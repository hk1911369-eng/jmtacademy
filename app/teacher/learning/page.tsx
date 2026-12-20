import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PortalLayout } from '@/components/portal-layout';
import { createClient } from '@/lib/supabase/server';
import { fetchAllPages } from '@/lib/pagination';
import { assignTeacherRevisionTask } from '@/app/actions/teacher-learning';
import { getPublicCopy } from '@/components/public-copy';

type Student = { id: string; full_name: string | null; student_code: string | null };
type Goal = { id: string; student_id: string; course_id: string; goal_type: string; target_value: number; current_value: number; period_end: string };
type Mastery = {
  student_id: string; concept_id: string; mastery_score: number; confidence: number; evidence_count: number;
  learning_concepts?: { title?: string; subject_id?: string; academic_subjects?: { name?: string } | { name?: string }[] | null } | { title?: string; subject_id?: string; academic_subjects?: { name?: string } | { name?: string }[] | null }[] | null;
};
type Revision = { id: string; student_id: string; course_id: string; title: string; scheduled_for: string; priority: number };
type Mistake = { id: string; student_id: string; course_id: string; mistake_type: string; occurrence_count: number; last_seen_at: string };

export default async function TeacherLearningInsights({ searchParams }: { searchParams?: Promise<{ revision_assigned?: string; error?: string }> }) {
  const params = searchParams ? await searchParams : {};
  const { locale, teacher } = await getPublicCopy();
  const learning = teacher.learning;
  const formatNumber = (value:number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const goalLabel = (value:string) => value === 'lesson_completions' ? learning.goalLessonCompletions : value.replaceAll('_', ' ');
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: actor } = await db.from('profiles').select('role').eq('id', user.id).single();
  const role = actor?.role ?? '';
  if (!['admin','teacher','staff'].includes(role)) redirect('/portal');

  const assignedResult = role === 'admin'
    ? await fetchAllPages((from, to) => db.from('courses').select('id,title')
      .is('archived_at', null).order('title').order('id').range(from, to))
    : await fetchAllPages((from, to) => db.from('course_assignments')
      .select('course:courses(id,title)').eq('teacher_id', user.id)
      .order('course_id').range(from, to));
  const courses = (assignedResult.data ?? []).map((item: any) => role === 'admin' ? item : item.course).filter(Boolean);
  const courseIds = courses.map((course: any) => course.id);
  const courseNames = new Map(courses.map((course: any) => [course.id, course.title]));

  // Page every result set: large institutes must not lose learners or evidence at the REST row cap.
  const enrollmentResult = courseIds.length
    ? role === 'admin'
      ? await fetchAllPages((from, to) => db.from('enrollments').select('student_id,course_id,status')
        .in('course_id', courseIds).eq('status', 'active')
        .order('student_id').order('course_id').order('id').range(from, to))
      : await fetchAllPages((from, to) => db.rpc('get_assigned_student_enrollments', { p_student_ids: null })
        .order('student_id').order('course_id').order('id').range(from, to))
    : { data: [] as any[], error: null };
  const activeEnrollments = (enrollmentResult.data ?? []).filter((row: any) => row.status === 'active' && courseIds.includes(row.course_id));
  const activeStudentIds: string[] = [...new Set<string>(activeEnrollments.map((row: any) => String(row.student_id)))];
  const profileResult = activeStudentIds.length
    ? await fetchAllPages((from, to) => db.from('profiles').select('id,full_name,student_code')
      .eq('role', 'student').in('id', activeStudentIds).order('id').range(from, to))
    : { data: [] as Student[], error: null };
  const students = (profileResult.data ?? []) as Student[];
  const [goalResult, masteryResult, revisionResult, mistakeResult, courseSubjectResult] = await Promise.all([
    activeStudentIds.length && courseIds.length
      ? fetchAllPages((from, to) => db.from('learner_study_goals')
        .select('id,student_id,course_id,goal_type,target_value,current_value,period_end')
        .in('student_id', activeStudentIds).in('course_id', courseIds).eq('status', 'active')
        .order('student_id').order('id').range(from, to))
      : Promise.resolve({ data: [] as Goal[], error: null }),
    activeStudentIds.length
      ? fetchAllPages((from, to) => db.from('learner_concept_mastery')
        .select('student_id,concept_id,mastery_score,confidence,evidence_count,learning_concepts(title,subject_id,academic_subjects(name))')
        .in('student_id', activeStudentIds).order('student_id').order('concept_id').range(from, to))
      : Promise.resolve({ data: [] as Mastery[], error: null }),
    activeStudentIds.length && courseIds.length
      ? fetchAllPages((from, to) => db.from('revision_tasks')
        .select('id,student_id,course_id,title,scheduled_for,priority')
        .in('student_id', activeStudentIds).in('course_id', courseIds).eq('status', 'pending')
        .order('student_id').order('scheduled_for').order('id').range(from, to))
      : Promise.resolve({ data: [] as Revision[], error: null }),
    activeStudentIds.length && courseIds.length
      ? fetchAllPages((from, to) => db.from('learner_mistake_memory')
        .select('id,student_id,course_id,mistake_type,occurrence_count,last_seen_at')
        .in('student_id', activeStudentIds).in('course_id', courseIds).gte('occurrence_count', 2)
        .order('student_id').order('last_seen_at', { ascending: false }).order('id').range(from, to))
      : Promise.resolve({ data: [] as Mistake[], error: null }),
    courseIds.length
      ? fetchAllPages((from, to) => db.from('course_subjects').select('course_id,subject_id')
        .in('course_id', courseIds).order('course_id').order('subject_id').range(from, to))
      : Promise.resolve({ data: [] as {course_id:string;subject_id:string}[], error: null }),
  ]);
  const goals = (goalResult.data ?? []) as Goal[];
  const mastery = (masteryResult.data ?? []) as Mastery[];
  const revisions = (revisionResult.data ?? []) as Revision[];
  const mistakes = (mistakeResult.data ?? []) as Mistake[];
  const dataLoadError = [assignedResult.error, enrollmentResult.error, profileResult.error,
    goalResult.error, masteryResult.error, revisionResult.error, mistakeResult.error, courseSubjectResult.error].some(Boolean);
  const studentById = new Map(students.map(student => [student.id, student]));
  const courseSubjectKeys = new Set((courseSubjectResult.data ?? []).map((row:any) => String(row.course_id) + ':' + String(row.subject_id)));
  const todayDhaka = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const now = Date.now();
  const due = revisions.filter(task => new Date(task.scheduled_for).getTime() <= now);
  const lowMastery = mastery.filter(item => Number(item.evidence_count) >= 2 && Number(item.mastery_score) < 0.5);
  const conceptGroups = new Map<string, { title: string; subject: string; total: number; learners: number; needsSupport: number }>();
  for (const item of mastery) {
    if (Number(item.evidence_count) < 2) continue;
    const concept = Array.isArray(item.learning_concepts) ? item.learning_concepts[0] : item.learning_concepts;
    const subject = Array.isArray(concept?.academic_subjects) ? concept.academic_subjects[0] : concept?.academic_subjects;
    const score = Number(item.mastery_score);
    const current = conceptGroups.get(item.concept_id) ?? {
      title: concept?.title ?? learning.learningConceptFallback,
      subject: subject?.name ?? learning.subjectFallback,
      total: 0,
      learners: 0,
      needsSupport: 0,
    };
    current.total += score;
    current.learners += 1;
    if (score < 0.5) current.needsSupport += 1;
    conceptGroups.set(item.concept_id, current);
  }
  const classConcepts = [...conceptGroups.entries()]
    .map(([conceptId, value]) => ({ conceptId, ...value, averageMastery: value.total / value.learners }))
    .sort((a, b) => a.averageMastery - b.averageMastery)
    .slice(0, 12);
  const activeStudentCount = activeStudentIds.length;

  return <PortalLayout role={role as 'admin'|'teacher'|'staff'} active="learning-insights" title={learning.title} returnTo="/teacher/learning">
    <section className="portal-content teacher-learning-insights">
      <div className="studio-heading">
        <div><span className="auth-kicker">{learning.kicker}</span><h1>{learning.title}</h1>
          <p className="muted">{learning.intro}</p></div>
        <Link className="quiet-button" href="/students/manage">{learning.studentRecords}</Link>
      </div>
      {params.revision_assigned && <p role="status" className="form-success">{learning.revisionAssigned}</p>}
      {params.error === 'revision' && <p role="alert" className="form-error">{learning.revisionAssignError}</p>}
      <div className="learning-graph-stats">
        <article className="portal-card"><strong>{formatNumber(courses.length)}</strong><span>{learning.assignedCourses}</span></article>
        <article className="portal-card"><strong>{formatNumber(activeStudentCount)}</strong><span>{learning.activeLearners}</span></article>
        <article className="portal-card"><strong>{formatNumber(due.length)}</strong><span>{learning.revisionTasksDue}</span></article>
        <article className="portal-card"><strong>{formatNumber(lowMastery.length)}</strong><span>{learning.lowMasterySignals}</span></article>
      </div>
      <article className="portal-card">
        <h2>{learning.topicHeatmap}</h2>
        <p className="muted">{learning.heatmapDescription}</p>
        {classConcepts.length === 0
          ? <p className="muted">{learning.heatmapEmpty}</p>
          : <ul className="learning-os-list">{classConcepts.map(item => {
              const average = Math.round(item.averageMastery * 100);
              return <li key={item.conceptId}>
                <b>{item.title}</b> <span className="muted">· {item.subject}</span>
                <div className="learning-os-stats">
                  <div className="learning-os-stat"><strong>{formatNumber(average)}%</strong><span>{learning.averageMastery}</span></div>
                  <div className="learning-os-stat"><strong>{formatNumber(item.learners)}</strong><span>{learning.learnersTracked}</span></div>
                  <div className="learning-os-stat"><strong>{formatNumber(item.needsSupport)}</strong><span>{learning.belowFifty}</span></div>
                </div>
                <div className="learning-os-meter" role="progressbar" aria-valuenow={average} aria-valuemin={0} aria-valuemax={100}>
                  <span style={{ width: average + '%' }} />
                </div>
              </li>;
            })}</ul>}
      </article>
      {dataLoadError && <p role="alert" className="form-error">{learning.dataLoadError}</p>}
      {!activeStudentCount ? <article className="portal-card"><h2>{learning.noActiveLearners}</h2><p className="muted">{learning.noActiveLearnersDescription}</p></article> :
        <div className="portal-grid">{activeStudentIds.map(studentId => {
          const student = studentById.get(studentId);
          const studentGoals = goals.filter(goal => goal.student_id === studentId);
          const studentRevisions = revisions.filter(task => task.student_id === studentId);
          const studentDue = studentRevisions.filter(task => new Date(task.scheduled_for).getTime() <= now);
          const studentMastery = lowMastery.filter(item => item.student_id === studentId);
          const studentMistakes = mistakes.filter(item => item.student_id === studentId);
          const courseSet = new Set<string>(activeEnrollments.filter((row: any) => row.student_id === studentId).map((row: any) => String(row.course_id)));
          const studentCourseNames = [...courseSet].map(id => courseNames.get(id) ?? learning.courseFallback).join(', ');
          return <article className="portal-card" key={studentId}>
            <span className="auth-kicker">{student?.student_code ?? learning.studentCodeFallback}</span>
            <h2>{student?.full_name ?? learning.studentFallback}</h2>
            <p className="muted">{studentCourseNames}</p>
            <div className="learning-os-stats">
              <div className="learning-os-stat"><strong>{formatNumber(studentGoals.length)}</strong><span>{learning.activeGoals}</span></div>
              <div className="learning-os-stat"><strong>{formatNumber(studentDue.length)}</strong><span>{learning.revisionDue}</span></div>
              <div className="learning-os-stat"><strong>{formatNumber(studentMastery.length)}</strong><span>{learning.weakConcepts}</span></div>
              <div className="learning-os-stat"><strong>{formatNumber(studentMistakes.length)}</strong><span>{learning.repeatedErrors}</span></div>
            </div>
            {studentGoals.length > 0 && <div><b>{learning.studyTargets}</b><ul className="learning-os-list">{studentGoals.map(goal => <li key={goal.id}>{formatNumber(goal.current_value)}/{formatNumber(goal.target_value)} {goalLabel(goal.goal_type)} · {courseNames.get(goal.course_id) ?? learning.courseFallback}</li>)}</ul></div>}
            {studentDue.length > 0 && <div><b>{learning.revisionOverdue}</b><ul className="learning-os-list">{studentDue.slice(0,4).map(task => <li key={task.id}>{task.title} · {courseNames.get(task.course_id) ?? learning.courseFallback}</li>)}</ul></div>}
            {studentMastery.length > 0 && <div><b>{learning.conceptsNeedingSupport}</b><ul className="learning-os-list">{studentMastery.slice(0,5).map(item => {
              const concept = Array.isArray(item.learning_concepts) ? item.learning_concepts[0] : item.learning_concepts;
              const score = Math.round(Number(item.mastery_score)*100);
              const assignedCourse = activeEnrollments.find((row:any) => row.student_id === studentId
                && courseSubjectKeys.has(String(row.course_id) + ':' + String(concept?.subject_id ?? '')));
              const alreadyPending = revisions.some((task:any) => task.student_id === studentId && task.concept_id === item.concept_id);
              return <li key={item.concept_id}>
                {concept?.title ?? learning.learningConceptFallback} · {formatNumber(score)}% mastery · {formatNumber(item.evidence_count)} {learning.evidence}
                {alreadyPending
                  ? <small className="learning-os-muted">{learning.revisionAlreadyPending}</small>
                  : assignedCourse && <details className="teacher-revision-assignment">
                      <summary>{learning.assignTargetedRevision}</summary>
                      <form action={assignTeacherRevisionTask} className="auth-form">
                        <input type="hidden" name="student_id" value={studentId}/>
                        <input type="hidden" name="course_id" value={assignedCourse.course_id}/>
                        <input type="hidden" name="concept_id" value={item.concept_id}/>
                        <label>{learning.reviewDate}
                          <input type="date" name="scheduled_date" min={todayDhaka} defaultValue={todayDhaka} required/>
                        </label>
                        <label>{learning.priority}
                          <select name="priority" defaultValue="2">
                            <option value="1">{learning.urgent}</option><option value="2">{learning.high}</option><option value="3">{learning.normal}</option>
                            <option value="4">{learning.low}</option><option value="5">{learning.optional}</option>
                          </select>
                        </label>
                        <button type="submit">{learning.assignRevision}</button>
                      </form>
                    </details>}
              </li>;
            })}</ul></div>}
            {studentMistakes.length > 0 && <div><b>{learning.repeatedMistakePatterns}</b><ul className="learning-os-list">{studentMistakes.slice(0,4).map(item => <li key={item.id}>{item.mistake_type.replaceAll('_',' ')} · {formatNumber(item.occurrence_count)}</li>)}</ul></div>}
            {!studentGoals.length&&!studentDue.length&&!studentMastery.length&&!studentMistakes.length&&<p className="muted">{learning.noInterventionSignal}</p>}
          </article>;
        })}</div>}
      <p className="muted small-note">{learning.privacyNote}</p>
    </section>
  </PortalLayout>;
}
