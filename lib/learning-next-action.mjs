const DAY_MS = 24 * 60 * 60 * 1000;
const ACTION_WINDOW_MS = 7 * DAY_MS;

function compareStableKey(left, right) {
  const a = String(left ?? '');
  const b = String(right ?? '');
  return a < b ? -1 : a > b ? 1 : 0;
}

function validTime(value, nowMs, includePast = false) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return null;
  if (timestamp > nowMs + ACTION_WINDOW_MS) return null;
  if (!includePast && timestamp < nowMs) return null;
  return timestamp;
}

function formatDhakaDate(timestamp) {
  return new Intl.DateTimeFormat('en-BD', {
    timeZone: 'Asia/Dhaka',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(timestamp));
}

function courseHref(courseId) {
  return '/learn/' + encodeURIComponent(courseId);
}


/**
 * Build a bounded revision queue without allowing old overdue rows to crowd
 * out the most recently overdue work or all upcoming work.
 */
export function buildRevisionTaskQueue({
  overdueTasks = [],
  upcomingTasks = [],
  now = new Date(),
  limit = 8,
} = {}) {
  const nowMs = new Date(now).getTime();
  if (!Number.isFinite(nowMs)) return [];
  const unique = new Map();
  for (const task of overdueTasks) {
    const timestamp = Date.parse(task?.scheduled_for ?? '');
    if (!task?.id || !Number.isFinite(timestamp) || timestamp >= nowMs) continue;
    unique.set(task.id, { task, timestamp, overdue: true });
  }
  for (const task of upcomingTasks) {
    const timestamp = Date.parse(task?.scheduled_for ?? '');
    if (!task?.id || !Number.isFinite(timestamp) || timestamp < nowMs || unique.has(task.id)) continue;
    unique.set(task.id, { task, timestamp, overdue: false });
  }
  const entries = [...unique.values()].sort((a, b) => {
    if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
    if (a.timestamp !== b.timestamp) return a.overdue ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
    return compareStableKey(a.task.id, b.task.id);
  });
  const safeLimit = Number.isFinite(Number(limit)) ? Math.max(0, Math.min(50, Math.floor(Number(limit)))) : 8;
  return entries.slice(0, safeLimit).map(entry => entry.task);
}

/**
 * Pick one explainable action from existing, authorised dashboard data.
 * This is a deterministic rules-based helper, not an AI prediction.
 */
export function selectNextLearningAction({
  revisionTasks = [],
  upcomingExams = [],
  upcomingAssignments = [],
  recommendations = [],
  continueLesson = null,
  courseNames = new Map(),
  now = new Date(),
} = {}) {
  const nowMs = new Date(now).getTime();
  const safeNow = Number.isFinite(nowMs) ? nowMs : Date.now();
  const candidates = [];

  for (const task of revisionTasks) {
    const timestamp = validTime(task?.scheduled_for, safeNow, true);
    if (timestamp === null || !task?.course_id || !task?.title || !courseNames?.has?.(task.course_id)) continue;
    candidates.push({
      kind: 'revision',
      id: task.id ?? task.title,
      timestamp,
      priority: Number.isFinite(Number(task.priority)) ? Number(task.priority) : 0,
      title: task.title,
      courseId: task.course_id,
    });
  }

  for (const assignment of upcomingAssignments) {
    const timestamp = validTime(assignment?.due_at, safeNow);
    if (timestamp === null || !assignment?.title) continue;
    candidates.push({ kind: 'assignment', id: assignment.id ?? assignment.title, timestamp, priority: 0, title: assignment.title });
  }

  for (const exam of upcomingExams) {
    const timestamp = validTime(exam?.starts_at, safeNow);
    if (timestamp === null || !exam?.title) continue;
    candidates.push({ kind: 'exam', id: exam.id ?? exam.title, timestamp, priority: 0, title: exam.title });
  }

  const kindOrder = { revision: 0, assignment: 1, exam: 2 };
  candidates.sort((a, b) => {
    const aOverdue = a.timestamp < safeNow;
    const bOverdue = b.timestamp < safeNow;
    if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;
    if (aOverdue && bOverdue && a.timestamp !== b.timestamp) return b.timestamp - a.timestamp;
    if (a.timestamp !== b.timestamp) return a.timestamp - b.timestamp;
    if (a.kind !== b.kind) return kindOrder[a.kind] - kindOrder[b.kind];
    if (a.priority !== b.priority) return b.priority - a.priority;
    return compareStableKey(a.id, b.id);
  });

  const selected = candidates[0];
  if (selected?.kind === 'revision') {
    const when = selected.timestamp < safeNow ? 'This review is overdue' : 'This review is scheduled';
    return {
      kind: 'revision',
      title: 'Review ' + selected.title,
      description: when + ' for ' + formatDhakaDate(selected.timestamp) + '. Open the course to work through it.',
      href: courseHref(selected.courseId),
      actionLabel: 'Open course',
    };
  }
  if (selected?.kind === 'assignment') {
    return {
      kind: 'assignment',
      title: 'Prepare: ' + selected.title,
      description: 'Due ' + formatDhakaDate(selected.timestamp) + '. Starting now gives you time to complete and check your work.',
      href: '/academic',
      actionLabel: 'Open academic hub',
    };
  }
  if (selected?.kind === 'exam') {
    return {
      kind: 'exam',
      title: 'Prepare for ' + selected.title,
      description: 'Scheduled for ' + formatDhakaDate(selected.timestamp) + '. Use a focused session to review the relevant course material.',
      href: '/academic',
      actionLabel: 'Open academic hub',
    };
  }


  if (continueLesson?.lessonId && continueLesson?.courseId && continueLesson?.lessonTitle) {
    const seconds = Math.max(0, Math.floor(Number(continueLesson.positionSeconds) || 0));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainder = seconds % 60;
    const positionLabel = hours > 0
      ? hours + ':' + String(minutes).padStart(2, '0') + ':' + String(remainder).padStart(2, '0')
      : minutes + ':' + String(remainder).padStart(2, '0');
    return {
      kind: 'continue',
      title: 'Continue ' + continueLesson.lessonTitle,
      description: 'Pick up at ' + positionLabel + ' in ' + (continueLesson.courseTitle || 'your course') + '. Your latest checkpoint is saved to your JMT account.',
      href: courseHref(continueLesson.courseId) + '#lesson-' + encodeURIComponent(continueLesson.lessonId),
      actionLabel: 'Resume lesson',
    };
  }

  const recommendation = [...recommendations]
    .filter(item => item?.lessonId && item?.courseId && item?.lessonTitle)
    .sort((a, b) => {
      const scoreA = Number(a.masteryScore);
      const scoreB = Number(b.masteryScore);
      const knownA = a.masteryScore !== null && a.masteryScore !== undefined
        && !(typeof a.masteryScore === 'string' && !a.masteryScore.trim())
        && Number.isFinite(scoreA) && scoreA >= 0 && scoreA <= 1;
      const knownB = b.masteryScore !== null && b.masteryScore !== undefined
        && !(typeof b.masteryScore === 'string' && !b.masteryScore.trim())
        && Number.isFinite(scoreB) && scoreB >= 0 && scoreB <= 1;
      if (knownA !== knownB) return knownA ? -1 : 1;
      if (knownA && scoreA !== scoreB) return scoreA - scoreB;
      return compareStableKey(a.lessonId, b.lessonId);
    })[0];
  if (recommendation) {
    const score = Number(recommendation.masteryScore);
    const hasValidScore = recommendation.masteryScore !== null && recommendation.masteryScore !== undefined
      && !(typeof recommendation.masteryScore === 'string' && !recommendation.masteryScore.trim())
      && Number.isFinite(score) && score >= 0 && score <= 1;
    const concept = recommendation.conceptTitle || 'this concept';
    const reason = recommendation.rootCauseFor
      ? 'Strengthen ' + concept + ' as a prerequisite for ' + recommendation.rootCauseFor + '.'
      : hasValidScore
        ? 'Your current evidence shows ' + Math.round(score * 100) + '% mastery for ' + concept + '.'
        : 'There is not enough mastery evidence yet for ' + concept + '. Use this lesson as a first focused review.';
    return {
      kind: 'recommendation',
      title: 'Study ' + recommendation.lessonTitle,
      description: reason,
      href: courseHref(recommendation.courseId) + '#lesson-' + encodeURIComponent(recommendation.lessonId),
      actionLabel: 'Study this lesson',
    };
  }

  const firstCourse = courseNames instanceof Map ? courseNames.entries().next().value : null;
  if (firstCourse) {
    return {
      kind: 'goal',
      title: 'Plan your next study week',
      description: 'There is no urgent item or evidence-backed review to prioritise yet. Set a manageable goal to shape your next study sessions.',
      href: '#learning-os-goal-form',
      actionLabel: 'Set a study goal',
    };
  }

  return {
    kind: 'explore',
    title: 'Choose where to begin',
    description: 'Explore available courses to start your learning journey. Your dashboard will become more personal as you build learning history.',
    href: '/courses',
    actionLabel: 'Explore courses',
  };
}
