import Link from 'next/link';
import { completeRevisionTask, createStudyGoal } from '@/app/actions/learning';

type Locale = 'en' | 'bn';
const bnCopy: Record<string, string> = {
'YOUR LEARNING OS':'আপনার শেখার অগ্রগতি','Today dashboard':'আজকের ড্যাশবোর্ড','A subject-independent view of your study goals, revision queue and topic mastery. Insights improve as you complete lessons and assessments.':'আপনার পড়ার লক্ষ্য, পুনরাবৃত্তির তালিকা এবং বিষয়ভিত্তিক দক্ষতার একত্রিত চিত্র। পাঠ ও মূল্যায়ন সম্পন্ন করার সঙ্গে সঙ্গে এখানে আরও তথ্য যুক্ত হবে।','PRIORITY':'অগ্রাধিকার','Your next step':'আপনার পরবর্তী কাজ','Complete this revision':'এই পুনরাবৃত্তি সম্পন্ন করুন','Study this lesson →':'এই পাঠটি পড়ুন →','Open academic centre →':'একাডেমিক কেন্দ্রে যান →','Open assignments →':'অ্যাসাইনমেন্ট দেখুন →','No scheduled learning action is available yet. Your next step will appear when a revision, assessment, assignment or evidence-backed lesson recommendation is available.':'এখনো কোনো নির্ধারিত কাজ নেই। পুনরাবৃত্তি, পরীক্ষা, অ্যাসাইনমেন্ট বা প্রমাণভিত্তিক পাঠের সুপারিশ পাওয়া গেলে এখানে দেখানো হবে।','Current goals':'চলতি লক্ষ্য','Revision due':'বাকি পুনরাবৃত্তি','Topics tracked':'অনুসরণ করা বিষয়','Mistakes to revisit':'আবার দেখার ভুল','Average mastery':'গড় দক্ষতা','Set a 7-day study target':'৭ দিনের পড়ার লক্ষ্য নির্ধারণ করুন','Goal type':'লক্ষ্যের ধরন','Lesson completions':'পাঠ সম্পন্ন','Target':'লক্ষ্যমাত্রা','Course (optional)':'কোর্স (ঐচ্ছিক)','All my courses':'আমার সব কোর্স','Create weekly goal':'সাপ্তাহিক লক্ষ্য তৈরি করুন','Open your Exam War Room →':'পরীক্ষার প্রস্তুতি কক্ষে যান →','My study goals':'আমার পড়ার লক্ষ্য','No active goals yet. Set your first target above.':'এখনো কোনো সক্রিয় লক্ষ্য নেই। উপরে প্রথম লক্ষ্য নির্ধারণ করুন।','Completed':'সম্পন্ন','Revision queue':'পুনরাবৃত্তির তালিকা','Your revision schedule will appear here when learning evidence is available.':'পড়াশোনার পর্যাপ্ত তথ্য পাওয়া গেলে এখানে পুনরাবৃত্তির সময়সূচি দেখানো হবে।','Mark revision complete':'পুনরাবৃত্তি সম্পন্ন হিসেবে চিহ্নিত করুন','Upcoming exams':'আসন্ন পরীক্ষা','No scheduled quizzes or written exams in your active courses.':'আপনার সক্রিয় কোর্সে কোনো কুইজ বা লিখিত পরীক্ষা নির্ধারিত নেই।','Upcoming assignments':'আসন্ন অ্যাসাইনমেন্ট','No upcoming assignment deadlines in your active courses.':'আপনার সক্রিয় কোর্সে কোনো আসন্ন অ্যাসাইনমেন্টের শেষ সময় নেই।','My mistake memory':'আমার ভুলের নোট','Your quiz mistakes will be saved here after concept-mapped quizzes are completed. Repeated patterns help target revision; they do not reduce your grade.':'ধারণাভিত্তিক কুইজ সম্পন্ন হলে আপনার ভুলগুলো এখানে সংরক্ষিত হবে। বারবার হওয়া ভুল পুনরাবৃত্তিতে সহায়তা করে; এগুলোর জন্য নম্বর কাটা হয় না।','Your answer:':'আপনার উত্তর:','Correct answer:':'সঠিক উত্তর:','Review the answer with your teacher.':'উত্তরটি শিক্ষকের সঙ্গে পর্যালোচনা করুন।','Explanation:':'ব্যাখ্যা:','Last seen':'সর্বশেষ দেখা','Recommended next steps':'পরবর্তী করণীয়','Personal lesson recommendations will appear when a topic has at least three verified learning signals and a published lesson is available in a currently paid course. Recommendations are based on evidence, not guesses.':'কোনো বিষয়ে অন্তত তিনটি যাচাইকৃত শেখার সংকেত এবং সক্রিয় পেইড কোর্সে প্রকাশিত পাঠ থাকলে ব্যক্তিগত সুপারিশ দেখানো হবে। অনুমানের বদলে শেখার তথ্যের ভিত্তিতে সুপারিশ করা হয়।','Prerequisite not assessed yet':'পূর্বশর্ত এখনো মূল্যায়ন করা হয়নি','Evidence-backed weak topic':'তথ্য দ্বারা চিহ্নিত দুর্বল বিষয়','Topic mastery map':'বিষয়ভিত্তিক দক্ষতার মানচিত্র','Topic-level mastery will appear after concepts are mapped to lessons and enough practice evidence is collected. Your scores are not guessed.':'ধারণার সঙ্গে পাঠ যুক্ত এবং পর্যাপ্ত অনুশীলনের তথ্য সংগ্রহ হলে বিষয়ভিত্তিক দক্ষতা দেখানো হবে। এখানে অনুমানভিত্তিক নম্বর দেখানো হয় না।','Learning topic':'শেখার বিষয়','Subject':'বিষয়','Course':'কোর্স','Priority':'অগ্রাধিকার','Scheduled review is due':'পুনরাবৃত্তির সময় হয়েছে','Assignment deadline':'অ্যাসাইনমেন্ট জমার শেষ সময়','Your course':'আপনার কোর্স','Course goal':'কোর্সের লক্ষ্য','All courses':'সব কোর্স','evidence items':'টি প্রমাণ','confidence':'আত্মবিশ্বাস','Revisit':'আবার দেখুন','ends':'শেষ হবে','Bangladesh time':'বাংলাদেশ সময়','marks':'নম্বর','minutes':'মিনিট','Open academic centre':'একাডেমিক কেন্দ্রে যান','Open assignment':'অ্যাসাইনমেন্ট খুলুন','occurrence':'বার','occurrences':'বার','current mastery':'বর্তমান দক্ষতা','Prerequisite to revisit for':'যে পূর্বশর্তটি আবার দেখতে হবে:','Course':'কোর্স'
};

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
  total_{t('marks')}:number; kind:string; duration_minutes:number|null;
};
type UpcomingAssignment = {
  id:string; title:string; course_id:string; due_at:string; max_marks:number;
};

type NextAction =
  | { kind: 'revision'; title: string; detail: string; taskId: string; scheduledAt?: string }
  | { kind: 'exam' | 'assignment' | 'recommendation'; title: string; detail: string; href: string; scheduledAt?: string };

const goalLabels: Record<string, string> = {
  lesson_completions: 'Lesson completions',
};

export function LearningOSDashboard({ locale, goals, revisionTasks, mastery, mistakes, recommendations, courseNames, upcomingExams, upcomingAssignments }: { locale: Locale;
  goals: Goal[]; revisionTasks: RevisionTask[]; mastery: Mastery[]; mistakes: Mistake[]; recommendations: Recommendation[];
  courseNames: Map<string, string>; upcomingExams: UpcomingExam[]; upcomingAssignments: UpcomingAssignment[];
}) {
  const t = (label: string) => locale === 'bn' ? (bnCopy[label] ?? label) : label;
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
      detail: `${courseNames.get(task.course_id) ?? t('Course')} · Priority ${task.priority}/5`,
      taskId: task.id,
    })),
    ...upcomingExams.map(exam => ({
      kind: 'exam' as const,
      title: exam.title,
      scheduledAt: exam.starts_at,
      detail: `${courseNames.get(exam.course_id) ?? 'Course'} · ${exam.kind === 'Quiz' ? 'কুইজ' : 'লিখিত পরীক্ষা'}`,
      href: exam.kind === 'Quiz' ? `/academic?attempt=${exam.id}` : `/academic?written=${exam.id}`,
    })),
    ...upcomingAssignments.map(assignment => ({
      kind: 'assignment' as const,
      title: assignment.title,
      scheduledAt: assignment.due_at,
      detail: `${courseNames.get(assignment.course_id) ?? 'Course'} · Assignment deadline`,
      href: '/academic#assignments',
    })),
  ].sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  const nextAction: NextAction | null = overdueRevision
    ? {
        kind: 'revision' as const,
        title: overdueRevision.title,
        detail: `${courseNames.get(overdueRevision.course_id) ?? 'Course'} · Priority ${overdueRevision.priority}/5 · Scheduled review is due`,
        taskId: overdueRevision.id,
      }
    : nextActionCandidates[0] ?? (recommendations[0] ? {
        kind: 'recommendation' as const,
        title: recommendations[0].lessonTitle,
        detail: `Revisit ${recommendations[0].conceptTitle} · ${courseNames.get(recommendations[0].courseId) ?? 'Your course'}`,
        href: `/learn/${recommendations[0].courseId}#lesson-${recommendations[0].lessonId}`,
      } : null);

  return <section id="learning-os" className="portal-card learning-os-panel">
    <span className="auth-kicker">{t('YOUR LEARNING OS')}</span>
    <h2>{t('Today dashboard')}</h2>
    <p className="learning-os-muted">{t('A subject-independent view of your study goals, revision queue and topic mastery. Insights improve as you complete lessons and assessments.')}</p>
    <section className="learning-next-step" aria-labelledby="learning-next-step-title">
      <span className="auth-kicker">{t('PRIORITY')}</span>
      <h3 id="learning-next-step-title">{t('Your next step')}</h3>
      {nextAction ? <>
        <p><b>{nextAction.title}</b></p>
        <p className="learning-os-muted">{nextAction.detail}</p>
        {nextAction.kind === 'revision' ? <form action={completeRevisionTask}>
          <input type="hidden" name="task_id" value={nextAction.taskId}/>
          <button type="submit">{t('Complete this revision')}</button>
        </form> : nextAction.kind === 'recommendation' ? <Link href={nextAction.href}>{t('Study this lesson →')}</Link> : <Link href={nextAction.href}>{nextAction.kind === 'exam' ? t('Open academic centre →') : t('Open assignments →')}</Link>}
      </> : <p className="learning-os-muted">{t('No scheduled learning action is available yet. Your next step will appear when a revision, assessment, assignment or evidence-backed lesson recommendation is available.')}</p>}
    </section>

    <div className="learning-os-stats">
      <div className="learning-os-stat"><strong>{goals.length}</strong><span>{t('Current goals')}</span></div>
      <div className="learning-os-stat"><strong>{dueCount}</strong><span>{t('Revision due')}</span></div>
      <div className="learning-os-stat"><strong>{mastery.length}</strong><span>{t('Topics tracked')}</span></div>
      <div className="learning-os-stat"><strong>{mistakes.length}</strong><span>{t('Mistakes to revisit')}</span></div>
      <div className="learning-os-stat"><strong>{averageMastery === null ? '—' : averageMastery + '%'}</strong><span>{t('Average mastery')}</span></div>
    </div>

    <h3>{t('Set a 7-day study target')}</h3>
    <form action={createStudyGoal} className="auth-form learning-os-goal-form">
      <label>{t('Goal type')}
        <select name="goal_type" defaultValue="lesson_completions" required>
          <option value="lesson_completions">{t('Lesson completions')}</option>
        </select>
      </label>
      <label>{t('Target')}
        <input name="target_value" type="number" {t('minutes')}="1" max="100000" step="1" required placeholder="e.g. 300"/>
      </label>
      <label>{t('Course (optional)')}
        <select name="course_id" defaultValue="">
          <option value="">{t('All my courses')}</option>
          {Array.from(courseNames.entries()).map(([id, title]) => <option value={id} key={id}>{title}</option>)}
        </select>
      </label>
      <button type="submit">{t('Create weekly goal')}</button>
    </form>

    <p><Link href="/student/exam-war-room">{t('Open your Exam War Room →')}</Link></p>



    <div className="learning-os-columns">
      <div>
        <h3>{t('My study goals')}</h3>
        {goals.length === 0 ? <p className="learning-os-muted">{t('No active goals yet. Set your first target above.')}</p> :
          <ul className="learning-os-list">{goals.map(goal => {
            const progress = Math.min(100, Math.round(Number(goal.current_value) / Number(goal.target_value) * 100));
            return <li key={goal.id}>
              <b>{t(goalLabels[goal.goal_type] ?? goal.goal_type)}</b> · {goal.current_value} / {goal.target_value} {goal.status === 'completed' ? '· '+t('Completed') : ''}
              <div className="learning-os-meter" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: progress + '%' }}/>
              </div>
              <small className="learning-os-muted">{goal.course_id ? courseNames.get(goal.course_id) ?? t('Course goal') : t('All courses')} · {t('ends')} {goal.period_end}</small>
            </li>;
          })}</ul>}
      </div>
      <div>
        <h3 id="revision-queue">{t('Revision queue')}</h3>
        {revisionTasks.length === 0 ? <p className="learning-os-muted">{t('Your revision schedule will appear here when learning evidence is available.')}</p> :
          <ul className="learning-os-list">{revisionTasks.map(task => <li key={task.id}>
            <b>{task.title}</b>
            <small className="learning-os-muted"> {courseNames.get(task.course_id) ?? t('Course')} · {new Date(task.scheduled_for).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' })} · {t('Priority')} {task.priority}/5</small>
            <form action={completeRevisionTask}>
              <input type="hidden" name="task_id" value={task.id}/>
              <button type="submit">{t('Mark revision complete')}</button>
            </form>
          </li>)}</ul>}
      </div>
    </div>

    <div className="learning-os-columns">
      <div>
        <h3>{t('Upcoming exams')}</h3>
        {upcomingExams.length === 0 ? <p className="learning-os-muted">{t('No scheduled quizzes or written exams in your active courses.')}</p> :
          <ul className="learning-os-list">{upcomingExams.map(exam => <li key={exam.kind + exam.id}>
            <b>{exam.title}</b> <span className="learning-os-muted">· {exam.kind === 'Quiz' ? 'কুইজ' : 'লিখিত পরীক্ষা'}</span>
            <small className="learning-os-muted">{courseNames.get(exam.course_id) ?? 'Course'} · {new Date(exam.starts_at).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})} {t('Bangladesh time')} · {exam.total_marks} marks{exam.duration_minutes ? ' · '+exam.duration_minutes+' min' : ''}</small>
            <p><a href="/academic">{t('Open academic centre →')}</a></p>
          </li>)}</ul>}
      </div>
      <div>
        <h3>{t('Upcoming assignments')}</h3>
        {upcomingAssignments.length === 0 ? <p className="learning-os-muted">{t('No upcoming assignment deadlines in your active courses.')}</p> :
          <ul className="learning-os-list">{upcomingAssignments.map(assignment => <li key={assignment.id}>
            <b>{assignment.title}</b>
            <small className="learning-os-muted">{courseNames.get(assignment.course_id) ?? 'Course'} · Due {new Date(assignment.due_at).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})} Bangladesh time · {assignment.max_marks} marks</small>
            <p><a href="/academic#assignments">{t('Open assignments →')}</a></p>
          </li>)}</ul>}
      </div>
    </div>

    <h3>{t('My mistake memory')}</h3>
    {mistakes.length === 0
      ? <p className="learning-os-muted">{t('Your quiz mistakes will be saved here after concept-mapped quizzes are completed. Repeated patterns help target revision; they do not reduce your grade.')}</p>
      : <div className="learning-os-columns">{mistakes.map(mistake => <details className="learning-os-stat" key={mistake.id}>
          <summary><b>{mistake.prompt_snapshot}</b><small className="learning-os-muted"> · {mistake.occurrence_count} {t('occurrence')}{mistake.occurrence_count===1?'':'s'} · {courseNames.get(mistake.course_id)?? t('Course')}</small></summary>
          <p><b>{t('Your answer:')}</b> {mistake.response_snapshot}</p>
          <p><b>{t('Correct answer:')}</b> {mistake.correct_answer_snapshot || t('Review the answer with your teacher.')}</p>
          {mistake.explanation_snapshot&&<p><b>{t('Explanation:')}</b> {mistake.explanation_snapshot}</p>}
          <small className="learning-os-muted">{t('Last seen')} {new Date(mistake.last_seen_at).toLocaleDateString('en-GB',{timeZone:'Asia/Dhaka'})} · {mistake.source_type}</small>
        </details>)}</div>}

    <h3>{t('Recommended next steps')}</h3>
    {recommendations.length === 0
      ? <p className="learning-os-muted">{t('Personal lesson recommendations will appear when a topic has at least three verified learning signals and a published lesson is available in a currently paid course. Recommendations are based on evidence, not guesses.')}</p>
      : <ul className="learning-os-list">{recommendations.map(item => <li key={item.lessonId}>
          <b>{item.lessonTitle}</b>
          <small className="learning-os-muted"> Revisit {item.conceptTitle} · {item.masteryScore===null ? t('Prerequisite not assessed yet'):Math.round(item.masteryScore*100)+'% '+t('current mastery')} · {item.rootCauseFor?t('Prerequisite to revisit for')+' '+item.rootCauseFor : t('Evidence-backed weak topic')} · {courseNames.get(item.courseId) ?? t('Your course')}</small>
          <p><Link href={`/learn/${item.courseId}#lesson-${item.lessonId}`}>{t('Study this lesson →')}</Link></p>
        </li>)}</ul>}

    <h3>{t('Topic mastery map')}</h3>
    {mastery.length === 0 ? <p className="learning-os-muted">{t('Topic-level mastery will appear after concepts are mapped to lessons and enough practice evidence is collected. Your scores are not guessed.')}</p> :
      <div className="learning-os-columns">{mastery.map(item => {
        const concept = Array.isArray(item.learning_concepts) ? item.learning_concepts[0] : item.learning_concepts;
        const subject = Array.isArray(concept?.academic_subjects) ? concept.academic_subjects[0] : concept?.academic_subjects;
        const score = Math.round(Number(item.mastery_score) * 100);
        return <div className="learning-os-stat" key={item.concept_id}>
          <b>{concept?.title ?? t('Learning topic')}</b>
          <small className="learning-os-muted"> · {subject?.name ?? t('Subject')} · {item.evidence_count} {t('evidence items')}</small>
          <div className="learning-os-meter" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: score + '%' }}/>
          </div>
          <small className="learning-os-muted">{score}% mastery · {Math.round(Number(item.confidence) * 100)}% {t('confidence')}</small>
        </div>;
      })}</div>}
  </section>;
}
