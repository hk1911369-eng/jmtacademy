import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { createClient } from '@/lib/supabase/server';
import { billingMonthEnd,currentBangladeshBillingPeriod } from '@/lib/pricing';
import { createExamWarRoomTarget,cancelExamWarRoomTarget } from '@/app/actions/exam-war-room';

type Target={id:string;course_id:string;target_track:string;exam_date:string;daily_minutes:number;target_score:number;status:string;plan_generated_at:string|null};
type Task={id:string;source_id:string;title:string;scheduled_for:string;priority:number;status:string};

export default async function ExamWarRoomPage({searchParams}:{searchParams:Promise<{created?:string;cancelled?:string;error?:string}>}) {
  const params=await searchParams;
  const { locale, exam } = await getPublicCopy();
  const trackLabel = (track: string) => exam.tracks[track as keyof typeof exam.tracks] ?? track;
  const statusLabel = (status: string) => exam.statuses[status as keyof typeof exam.statuses] ?? status.replaceAll('_',' ');
  const formatNumber = (value: number) => value.toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-GB');
  const formatDate = (value: string) => new Date(value).toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { timeZone: 'Asia/Dhaka', year: 'numeric', month: 'short', day: 'numeric' });
  const db=await createClient();
  const {data:{user}}=await db.auth.getUser();
  if(!user)redirect('/login');
  const {data:profile}=await db.from('profiles').select('role').eq('id',user.id).single();
  if(profile?.role!=='student')redirect('/portal');

  const periodEnd=billingMonthEnd(currentBangladeshBillingPeriod());
  const {data:enrollments}=await db.from('enrollments').select('course_id')
    .eq('student_id',user.id).eq('status','active').eq('admission_fee_paid',true).gte('paid_through',periodEnd);
  const courseIds=[...new Set((enrollments??[]).map(row=>row.course_id))];
  const {data:courses}=courseIds.length
    ? await db.from('courses').select('id,title,subjects').in('id',courseIds).is('archived_at',null)
    : {data:[] as {id:string;title:string;subjects:string[]|null}[]};
  const {data:targets}=await db.from('learner_exam_targets').select('id,course_id,target_track,exam_date,daily_minutes,target_score,status,plan_generated_at')
    .eq('student_id',user.id).order('created_at',{ascending:false}).limit(10);
  const targetIds=(targets??[]).map(target=>target.id);
  const {data:tasks}=targetIds.length
    ? await db.from('revision_tasks').select('id,source_id,title,scheduled_for,priority,status')
      .eq('student_id',user.id).in('source_type',['exam_plan','exam_war_room']).in('source_id',targetIds).order('scheduled_for').limit(1000)
    : {data:[] as Task[]};
  const courseNames=new Map((courses??[]).map(course=>[course.id,course.title]));
  const dhakaDate=(value:Date)=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(value);
  const minExamDate=dhakaDate(new Date(Date.now()+7*24*60*60*1000));
  const maxExamDate=dhakaDate(new Date(Date.now()+365*24*60*60*1000));

  return <PortalLayout role="student" active="exam-war-room" title={exam.title} returnTo="/student">
    <section className="portal-content exam-war-room">
      <header className="exam-war-room-intro">
        <span className="auth-kicker">{exam.kicker}</span>
        <h1>{exam.title}</h1>
        <p className="muted">{exam.intro}</p>
      </header>
      {params.created&&<p className="form-success" role="status">{exam.created}</p>}
      {params.cancelled&&<p className="form-success" role="status">{exam.cancelled}</p>}
      {params.error&&<p className="form-error" role="alert">{exam.error}</p>}

      <section className="exam-plan-builder" aria-labelledby="exam-plan-builder-title">
        <div className="exam-section-heading">
          <div><span className="auth-kicker">{exam.start}</span><h2 id="exam-plan-builder-title">{exam.builderTitle}</h2></div>
          <span className="exam-section-index">{exam.planIndex}</span>
        </div>
        {courses?.length ? <article className="portal-card exam-plan-form-card">
        <form action={createExamWarRoomTarget} className="auth-form exam-war-room-form">
          <label>{exam.course}
            <select name="course_id" required>{courses.map(course=><option key={course.id} value={course.id}>{course.title} · {(course.subjects??[]).join(', ')}</option>)}</select>
          </label>
          <label>{exam.targetExam}
            <select name="target_track" defaultValue="hsc" required>
              {Object.entries(exam.tracks).map(([value,label])=><option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>{exam.examDate}
            <input type="date" name="exam_date" min={minExamDate} max={maxExamDate} required/>
            <small className="muted">{exam.dateHint}</small>
          </label>
          <label>{exam.dailyStudy}
            <input type="number" name="daily_minutes" min="15" max="600" step="5" defaultValue="120" required/>
          </label>
          <label>{exam.targetScore}
            <input type="number" name="target_score" min="1" max="100" step="1" defaultValue="85" required/>
          </label>
          <button type="submit">{exam.generate}</button>
        </form>
      </article> : <article className="portal-card exam-plan-unavailable"><span className="auth-kicker">{exam.accessRequired}</span><h3>{exam.noActiveCourse}</h3><p className="muted">{exam.paidCourseRequired}</p><Link href="/student">{exam.reviewCourses}</Link></article>}
      </section>

      <section className="exam-plan-history" aria-labelledby="exam-plan-history-title">
        <div className="exam-section-heading">
          <div><span className="auth-kicker">{exam.preparation}</span><h2 id="exam-plan-history-title">{exam.plans}</h2><p className="muted">{exam.planDescription}</p></div>
          <span className="exam-section-index">{formatNumber((targets??[]).length).padStart(2,'0')} / {exam.plansIndex}</span>
        </div>
        <div className="exam-war-room-plans">
          {(targets??[]).map(target=>{
            const targetTasks=(tasks??[]).filter(task=>task.source_id===target.id);
            const pending=targetTasks.filter(task=>task.status==='pending');
            const completed=targetTasks.filter(task=>task.status==='completed');
            const skipped=targetTasks.filter(task=>task.status==='skipped');
            const cancelled=targetTasks.filter(task=>task.status==='cancelled');
            return <article className="portal-card exam-plan-card" key={target.id}>
              <header className="exam-plan-card-heading">
                <div><span className="auth-kicker">{trackLabel(target.target_track)}</span>
                  <h3>{courseNames.get(target.course_id)??exam.course} <span aria-hidden="true">·</span> <time dateTime={target.exam_date}>{formatDate(target.exam_date)}</time></h3>
                  <p className="muted">{formatNumber(target.daily_minutes)} {exam.minutesPerDay} <span aria-hidden="true">·</span> {exam.targetPrefix} {formatNumber(target.target_score)}{exam.targetSuffix}</p></div>
                <div className="exam-plan-card-actions"><span className="exam-plan-status" data-status={target.status}>{statusLabel(target.status)}</span>
                  {target.status==='active'&&<form action={cancelExamWarRoomTarget}><input type="hidden" name="target_id" value={target.id}/><button type="submit" className="quiet-button">{exam.cancelPlan}</button></form>}
                </div>
              </header>
              <div className="exam-plan-summary" aria-label={exam.revisionSummary}>
                <div><strong>{targetTasks.length}</strong><span>{exam.planned}</span></div>
                <div><strong>{pending.length}</strong><span>{exam.pending}</span></div>
                <div><strong>{completed.length}</strong><span>{exam.completed}</span></div>
                <div><strong>{skipped.length}</strong><span>{exam.skipped}</span></div>
                <div><strong>{cancelled.length}</strong><span>{exam.cancelledStatus}</span></div>
              </div>
              {targetTasks.length===0?<p className="exam-plan-empty muted">{exam.noMappedConcepts}</p>:
                <><ol className="exam-plan-task-list" aria-label={exam.scheduledTasks}>{targetTasks.slice(0,30).map(task=><li key={task.id}>
                  <div><b>{task.title}</b><small><time dateTime={task.scheduled_for}>{new Date(task.scheduled_for).toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-GB',{timeZone:'Asia/Dhaka'})}</time> <span aria-hidden="true">·</span> {exam.priority} {formatNumber(task.priority)}/{formatNumber(5)}</small></div>
                  <span className="exam-task-status" data-status={task.status}>{statusLabel(task.status)}</span>
                </li>)}</ol>{targetTasks.length>30&&<p className="exam-plan-list-note">{exam.showingFirst} {formatNumber(targetTasks.length)} {exam.scheduledTasksCount}</p>}</>}
            </article>;
          })}
          {!targets?.length&&<article className="portal-card exam-plan-empty-state"><span className="auth-kicker">{exam.noPlans}</span><h3>{exam.startWithTarget}</h3><p className="muted">{exam.createPlanHint}</p></article>}
        </div>
      </section>
    </section>
  </PortalLayout>;
}
