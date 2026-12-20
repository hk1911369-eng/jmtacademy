import Link from 'next/link';
import { completeRevisionTask, createStudyGoal } from '@/app/actions/learning';

type Locale = 'en' | 'bn';

const dashboardCopy = {
  en: { kicker:'{t('kicker')}', title:'{t('title')}', intro:'{t('intro')}', priority:'{t('priority')}', next:'{t('next')}', completeRevision:'{t('completeRevision')}', studyLesson:'{t('studyLesson')}', academicCentre:'{t('academicCentre')}', assignments:'{t('assignments')}', noAction:'No scheduled learning action is available yet. {t('next')} will appear when a revision, assessment, assignment or evidence-backed lesson recommendation is available.', goals:'{t('goals')}', due:'{t('due')}', tracked:'{t('tracked')}', mistakes:'{t('mistakes')}', mastery:'{t('mastery')}', target:'{t('target')}', goalType:'{t('goalType')}', lessonCompletions:'{t('lessonCompletions')}', targetLabel:'{t('targetLabel')}', courseOptional:'{t('courseOptional')}', allCourses:'{t('allCourses')}', createGoal:'{t('createGoal')}', warRoom:'{t('warRoom')}', myGoals:'{t('myGoals')}', noGoals:'{t('noGoals')}', completed:'{t('completed')}', ends:'ends', revisionQueue:'{t('revisionQueue')}', noRevision:'{t('noRevision')}', markComplete:'{t('markComplete')}', upcomingExams:'{t('upcomingExams')}', noExams:'{t('noExams')}', upcomingAssignments:'{t('upcomingAssignments')}', noAssignments:'{t('noAssignments')}', mistakeMemory:'{t('mistakeMemory')}', noMistakes:'{t('noMistakes')}', yourAnswer:'{t('yourAnswer')}', correctAnswer:'{t('correctAnswer')}', explanation:'{t('explanation')}', reviewTeacher:'{t('reviewTeacher')}', lastSeen:'{t('lastSeen')}', recommended:'{t('recommended')}', noRecommendations:'{t('noRecommendations')}', revisit:'Revisit', prerequisite:'{t('prerequisite')}', weakTopic:'{t('weakTopic')}', masteryMap:'{t('masteryMap')}', noMastery:'{t('noMastery')}', evidence:'evidence items', confidence:'confidence', course:t('course'), priorityLabel:'Priority', reviewDue:'Scheduled review is due', assignmentDeadline:'Assignment deadline', yourCourse:t('yourCourse'), learningTopic:'{t('learningTopic')}', subject:'{t('subject')}', studyGoal:t('studyGoal') },
  bn: { kicker:'আপনার শেখার অগ্রগতি', title:'আজকের ড্যাশবোর্ড', intro:'আপনার পড়ার লক্ষ্য, পুনরাবৃত্তির তালিকা এবং বিষয়ভিত্তিক দক্ষতার একত্রিত চিত্র। পাঠ ও মূল্যায়ন সম্পন্ন করার সঙ্গে সঙ্গে এখানে আরও তথ্য যুক্ত হবে।', priority:'অগ্রাধিকার', next:'আপনার পরবর্তী কাজ', completeRevision:'এই পুনরাবৃত্তি সম্পন্ন করুন', studyLesson:'এই পাঠটি পড়ুন →', academicCentre:'একাডেমিক কেন্দ্রে যান →', assignments:'অ্যাসাইনমেন্ট দেখুন →', noAction:'এখনো কোনো নির্ধারিত কাজ নেই। পুনরাবৃত্তি, পরীক্ষা, অ্যাসাইনমেন্ট বা প্রমাণভিত্তিক পাঠের সুপারিশ পাওয়া গেলে এখানে দেখানো হবে।', goals:'চলতি লক্ষ্য', due:'বাকি পুনরাবৃত্তি', tracked:'অনুসরণ করা বিষয়', mistakes:'আবার দেখার ভুল', mastery:'গড় দক্ষতা', target:'৭ দিনের পড়ার লক্ষ্য নির্ধারণ করুন', goalType:'লক্ষ্যের ধরন', lessonCompletions:'পাঠ সম্পন্ন', targetLabel:'লক্ষ্যমাত্রা', courseOptional:'কোর্স (ঐচ্ছিক)', allCourses:'আমার সব কোর্স', createGoal:'সাপ্তাহিক লক্ষ্য তৈরি করুন', warRoom:'পরীক্ষার প্রস্তুতি কক্ষে যান →', myGoals:'আমার পড়ার লক্ষ্য', noGoals:'এখনো কোনো সক্রিয় লক্ষ্য নেই। উপরে প্রথম লক্ষ্য নির্ধারণ করুন।', completed:'সম্পন্ন', ends:'শেষ হবে', revisionQueue:'পুনরাবৃত্তির তালিকা', noRevision:'পড়াশোনার পর্যাপ্ত তথ্য পাওয়া গেলে এখানে পুনরাবৃত্তির সময়সূচি দেখানো হবে।', markComplete:'পুনরাবৃত্তি সম্পন্ন হিসেবে চিহ্নিত করুন', upcomingExams:'আসন্ন পরীক্ষা', noExams:'আপনার সক্রিয় কোর্সে কোনো কুইজ বা লিখিত পরীক্ষা নির্ধারিত নেই।', upcomingAssignments:'আসন্ন অ্যাসাইনমেন্ট', noAssignments:'আপনার সক্রিয় কোর্সে কোনো আসন্ন অ্যাসাইনমেন্টের শেষ সময় নেই।', mistakeMemory:'আমার ভুলের নোট', noMistakes:'ধারণাভিত্তিক কুইজ সম্পন্ন হলে আপনার ভুলগুলো এখানে সংরক্ষিত হবে। বারবার হওয়া ভুল পুনরাবৃত্তিতে সহায়তা করে; এগুলোর জন্য নম্বর কাটা হয় না।', yourAnswer:'আপনার উত্তর:', correctAnswer:'সঠিক উত্তর:', explanation:'ব্যাখ্যা:', reviewTeacher:'উত্তরটি শিক্ষকের সঙ্গে পর্যালোচনা করুন।', lastSeen:'সর্বশেষ দেখা', recommended:'পরবর্তী করণীয়', noRecommendations:'কোনো বিষয়ে অন্তত তিনটি যাচাইকৃত শেখার সংকেত এবং সক্রিয় পেইড কোর্সে প্রকাশিত পাঠ থাকলে ব্যক্তিগত সুপারিশ দেখানো হবে। অনুমানের বদলে শেখার তথ্যের ভিত্তিতে সুপারিশ করা হয়।', revisit:'আবার দেখুন', prerequisite:'পূর্বশর্ত এখনো মূল্যায়ন করা হয়নি', weakTopic:'তথ্য দ্বারা চিহ্নিত দুর্বল বিষয়', masteryMap:'বিষয়ভিত্তিক দক্ষতার মানচিত্র', noMastery:'ধারণার সঙ্গে পাঠ যুক্ত এবং পর্যাপ্ত অনুশীলনের তথ্য সংগ্রহ হলে বিষয়ভিত্তিক দক্ষতা দেখানো হবে। এখানে অনুমানভিত্তিক নম্বর দেখানো হয় না।', evidence:'টি প্রমাণ', confidence:'আত্মবিশ্বাস', course:'কোর্স', priorityLabel:'অগ্রাধিকার', reviewDue:'পুনরাবৃত্তির সময় হয়েছে', assignmentDeadline:'অ্যাসাইনমেন্ট জমার শেষ সময়', yourCourse:'আপনার কোর্স', learningTopic:'শেখার বিষয়', subject:'বিষয়', studyGoal:'কোর্সের লক্ষ্য' }
} as const;

type CopyKey = keyof typeof dashboardCopy.en;

type Goal = {
  id: string; goal_type: string; target_value: number; current_value: number;
  period_start: string; period_end: string; course_id: string | null; status: 'active' | 'completed';
};
type RevisionTask = {
  id: string; title: string; scheduled_for: string; priority: number; course_id: string;
};
type Recommendation = { lessonId:string; lessonTitle:string; courseId:string; conceptTitle:string; masteryScore:number|null; rootCauseFor:string|null };
type Mistake = { id:string; course_id:string; source_type:string; mistake_type:string; prompt_snapshot:string; response_snapshot:string; correct_answer_snapshot:string; explanation_snapshot:string; occurrence_count:number; last_seen_at:string };
type Mastery = {
  concept_id: string; mastery_score: number; confidence: number; evidence_count: number;
  learning_concepts?: { title?: string; academic_subjects?: { name?: string } | { name?: string }[] | null } | { title?: string; academic_subjects?: { name?: string } | { name?: string }[] | null }[] | null;
};
type UpcomingExam = {
  id:string; title:string; course_id:string; starts_at:string; ends_at:string|null;
  total_marks:number; kind:string; duration_minutes:number|null;
};
type UpcomingAssignment = {
  id:string; title:string; course_id:string; due_at:string; max_marks:number;
};

type NextAction =
  | { kind: 'revision'; title: string; detail: string; taskId: string; scheduledAt?: string }
  | { kind: 'exam' | 'assignment' | 'recommendation'; title: string; detail: string; href: string; scheduledAt?: string };

const goalLabels: Record<string, string> = {
  lesson_completions: '{t('lessonCompletions')}',
};

export function LearningOSDashboard({ locale, goals, revisionTasks, mastery, mistakes, recommendations, courseNames, upcomingExams, upcomingAssignments }: { locale: Locale;
  goals: Goal[]; revisionTasks: RevisionTask[]; mastery: Mastery[]; mistakes: Mistake[]; recommendations: Recommendation[];
  courseNames: Map<string, string>; upcomingExams: UpcomingExam[]; upcomingAssignments: UpcomingAssignment[];
}) {
  const dueCount = revisionTasks.filter(task => new Date(task.scheduled_for) <= new Date()).length;
  const averageMastery = mastery.length
    ? Math.round(mastery.reduce((sum, item) => sum + Number(item.mastery_score), 0) / mastery.length * 100)
    : null;

  const now = Date.now();
  const overdueRevision = revisionTasks
    .filter(task => new Date(task.scheduled_for).getTime() <= now)
    .sort((a, b) => b.priority - a.priority || new Date(a.scheduled_for).getTime() - new Date(b.scheduled_for).getTime())[0];
  const nextActionCandidates = [
    ...revisionTasks.map(task => ({
      kind: 'revision' as const,
      title: task.title,
      scheduledAt: task.scheduled_for,
      detail: `${courseNames.get(task.course_id) ?? 'Course'} · ${t('priorityLabel')} ${task.priority}/5`,
      taskId: task.id,
    })),
    ...upcomingExams.map(exam => ({
      kind: 'exam' as const,
      title: exam.title,
      scheduledAt: exam.starts_at,
      detail: `${courseNames.get(exam.course_id) ?? 'Course'} · ${exam.kind}`,
      href: exam.kind === 'Quiz' ? `/academic?attempt=${exam.id}` : `/academic?written=${exam.id}`,
    })),
    ...upcomingAssignments.map(assignment => ({
      kind: 'assignment' as const,
      title: assignment.title,
      scheduledAt: assignment.due_at,
      detail: `${courseNames.get(assignment.course_id) ?? 'Course'} · ${t('assignmentDeadline')}`,
      href: '/academic#assignments',
    })),
  ].sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  const nextAction: NextAction | null = overdueRevision
    ? {
        kind: 'revision' as const,
        title: overdueRevision.title,
        detail: `${courseNames.get(overdueRevision.course_id) ?? 'Course'} · Priority ${overdueRevision.priority}/5 · ${t('reviewDue')}`,
        taskId: overdueRevision.id,
      }
    : nextActionCandidates[0] ?? (recommendations[0] ? {
        kind: 'recommendation' as const,
        title: recommendations[0].lessonTitle,
        detail: `{t('revisit')} ${recommendations[0].conceptTitle} · ${courseNames.get(recommendations[0].courseId) ?? 'Your course'}`,
        href: `/learn/${recommendations[0].courseId}#lesson-${recommendations[0].lessonId}`,
      } : null);

  return <section id="learning-os" className="portal-card learning-os-panel">
    <span className="auth-kicker">{t('kicker')}</span>
    <h2>{t('title')}</h2>
    <p className="learning-os-muted">{t('intro')}</p>
    <section className="learning-next-step" aria-labelledby="learning-next-step-title">
      <span className="auth-kicker">{t('priority')}</span>
      <h3 id="learning-next-step-title">{t('next')}</h3>
      {nextAction ? <>
        <p><b>{nextAction.title}</b></p>
        <p className="learning-os-muted">{nextAction.detail}</p>
        {nextAction.kind === 'revision' ? <form action={completeRevisionTask}>
          <input type="hidden" name="task_id" value={nextAction.taskId}/>
          <button type="submit">{t('completeRevision')}</button>
        </form> : nextAction.kind === 'recommendation' ? <Link href={nextAction.href}>{t('studyLesson')}</Link> : <Link href={nextAction.href}>Open {nextAction.kind === 'exam' ? 'academic centre' : 'assignments'} →</Link>}
      </> : <p className="learning-os-muted">No scheduled learning action is available yet. {t('next')} will appear when a revision, assessment, assignment or evidence-backed lesson recommendation is available.</p>}
    </section>

    <div className="learning-os-stats">
      <div className="learning-os-stat"><strong>{goals.length}</strong><span>{t('goals')}</span></div>
      <div className="learning-os-stat"><strong>{dueCount}</strong><span>{t('due')}</span></div>
      <div className="learning-os-stat"><strong>{mastery.length}</strong><span>{t('tracked')}</span></div>
      <div className="learning-os-stat"><strong>{mistakes.length}</strong><span>{t('mistakes')}</span></div>
      <div className="learning-os-stat"><strong>{averageMastery === null ? '—' : averageMastery + '%'}</strong><span>{t('mastery')}</span></div>
    </div>

    <h3>{t('target')}</h3>
    <form action={createStudyGoal} className="auth-form learning-os-goal-form">
      <label>{t('goalType')}
        <select name="goal_type" defaultValue="lesson_completions" required>
          <option value="lesson_completions">{t('lessonCompletions')}</option>
        </select>
      </label>
      <label>{t('targetLabel')}
        <input name="target_value" type="number" min="1" max="100000" step="1" required placeholder="e.g. 300"/>
      </label>
      <label>{t('courseOptional')}
        <select name="course_id" defaultValue="">
          <option value="">{t('allCourses')}</option>
          {Array.from(courseNames.entries()).map(([id, title]) => <option value={id} key={id}>{title}</option>)}
        </select>
      </label>
      <button type="submit">{t('createGoal')}</button>
    </form>

    <p><Link href="/student/exam-war-room">{t('warRoom')}</Link></p>



    <div className="learning-os-columns">
      <div>
        <h3>{t('myGoals')}</h3>
        {goals.length === 0 ? <p className="learning-os-muted">{t('noGoals')}</p> :
          <ul className="learning-os-list">{goals.map(goal => {
            const progress = Math.min(100, Math.round(Number(goal.current_value) / Number(goal.target_value) * 100));
            return <li key={goal.id}>
              <b>{goalLabels[goal.goal_type] ?? goal.goal_type}</b> · {goal.current_value} / {goal.target_value} {goal.status === 'completed' ? '· {t('completed')}' : ''}
              <div className="learning-os-meter" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: progress + '%' }}/>
              </div>
              <small className="learning-os-muted">{goal.course_id ? courseNames.get(goal.course_id) ?? 'Course goal' : 'All courses'} · ends {goal.period_end}</small>
            </li>;
          })}</ul>}
      </div>
      <div>
        <h3 id="revision-queue">{t('revisionQueue')}</h3>
        {revisionTasks.length === 0 ? <p className="learning-os-muted">{t('noRevision')}</p> :
          <ul className="learning-os-list">{revisionTasks.map(task => <li key={task.id}>
            <b>{task.title}</b>
            <small className="learning-os-muted"> {courseNames.get(task.course_id) ?? 'Course'} · {new Date(task.scheduled_for).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' })} · Priority {task.priority}/5</small>
            <form action={completeRevisionTask}>
              <input type="hidden" name="task_id" value={task.id}/>
              <button type="submit">{t('markComplete')}</button>
            </form>
          </li>)}</ul>}
      </div>
    </div>

    <div className="learning-os-columns">
      <div>
        <h3>{t('upcomingExams')}</h3>
        {upcomingExams.length === 0 ? <p className="learning-os-muted">{t('noExams')}</p> :
          <ul className="learning-os-list">{upcomingExams.map(exam => <li key={exam.kind + exam.id}>
            <b>{exam.title}</b> <span className="learning-os-muted">· {exam.kind}</span>
            <small className="learning-os-muted">{courseNames.get(exam.course_id) ?? 'Course'} · {new Date(exam.starts_at).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})} Bangladesh time · {exam.total_marks} marks{exam.duration_minutes ? ' · '+exam.duration_minutes+' min' : ''}</small>
            <p><a href="/academic">Open academic centre</a></p>
          </li>)}</ul>}
      </div>
      <div>
        <h3>{t('upcomingAssignments')}</h3>
        {upcomingAssignments.length === 0 ? <p className="learning-os-muted">{t('noAssignments')}</p> :
          <ul className="learning-os-list">{upcomingAssignments.map(assignment => <li key={assignment.id}>
            <b>{assignment.title}</b>
            <small className="learning-os-muted">{courseNames.get(assignment.course_id) ?? 'Course'} · Due {new Date(assignment.due_at).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})} Bangladesh time · {assignment.max_marks} marks</small>
            <p><a href="/academic#assignments">Open assignment</a></p>
          </li>)}</ul>}
      </div>
    </div>

    <h3>{t('mistakeMemory')}</h3>
    {mistakes.length === 0
      ? <p className="learning-os-muted">{t('noMistakes')}</p>
      : <div className="learning-os-columns">{mistakes.map(mistake => <details className="learning-os-stat" key={mistake.id}>
          <summary><b>{mistake.prompt_snapshot}</b><small className="learning-os-muted"> · {mistake.occurrence_count} occurrence{mistake.occurrence_count===1?'':'s'} · {courseNames.get(mistake.course_id)??'Course'}</small></summary>
          <p><b>{t('yourAnswer')}</b> {mistake.response_snapshot}</p>
          <p><b>{t('correctAnswer')}</b> {mistake.correct_answer_snapshot||'{t('reviewTeacher')}'}</p>
          {mistake.explanation_snapshot&&<p><b>{t('explanation')}</b> {mistake.explanation_snapshot}</p>}
          <small className="learning-os-muted">{t('lastSeen')} {new Date(mistake.last_seen_at).toLocaleDateString('en-GB',{timeZone:'Asia/Dhaka'})} · {mistake.source_type}</small>
        </details>)}</div>}

    <h3>{t('recommended')}</h3>
    {recommendations.length === 0
      ? <p className="learning-os-muted">{t('noRecommendations')}</p>
      : <ul className="learning-os-list">{recommendations.map(item => <li key={item.lessonId}>
          <b>{item.lessonTitle}</b>
          <small className="learning-os-muted"> {t('revisit')} {item.conceptTitle} · {item.masteryScore===null?'{t('prerequisite')}':Math.round(item.masteryScore*100)+'% current mastery'} · {item.rootCauseFor?'Prerequisite to revisit for '+item.rootCauseFor:'{t('weakTopic')}'} · {courseNames.get(item.courseId) ?? 'Your course'}</small>
          <p><Link href={`/learn/${item.courseId}#lesson-${item.lessonId}`}>{t('studyLesson')}</Link></p>
        </li>)}</ul>}

    <h3>{t('masteryMap')}</h3>
    {mastery.length === 0 ? <p className="learning-os-muted">{t('noMastery')}</p> :
      <div className="learning-os-columns">{mastery.map(item => {
        const concept = Array.isArray(item.learning_concepts) ? item.learning_concepts[0] : item.learning_concepts;
        const subject = Array.isArray(concept?.academic_subjects) ? concept.academic_subjects[0] : concept?.academic_subjects;
        const score = Math.round(Number(item.mastery_score) * 100);
        return <div className="learning-os-stat" key={item.concept_id}>
          <b>{concept?.title ?? '{t('learningTopic')}'}</b>
          <small className="learning-os-muted"> · {subject?.name ?? '{t('subject')}'} · {item.evidence_count} {t('evidence')}</small>
          <div className="learning-os-meter" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: score + '%' }}/>
          </div>
          <small className="learning-os-muted">{score}% mastery · {Math.round(Number(item.confidence) * 100)}% {t('confidence')}</small>
        </div>;
      })}</div>}
  </section>;
}
