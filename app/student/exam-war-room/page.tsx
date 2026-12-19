import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PortalLayout } from '@/components/portal-layout';
import { createClient } from '@/lib/supabase/server';
import { billingMonthEnd,currentBangladeshBillingPeriod } from '@/lib/pricing';
import { createExamWarRoomTarget,cancelExamWarRoomTarget } from '@/app/actions/exam-war-room';

type Target={id:string;course_id:string;target_track:string;exam_date:string;daily_minutes:number;target_score:number;status:string;plan_generated_at:string|null};
type Task={id:string;source_id:string;title:string;scheduled_for:string;priority:number;status:string};

const trackLabels:Record<string,string>={primary:'Primary / junior school',ssc:'SSC / secondary',hsc:'HSC / higher secondary',medical:'Medical admission',engineering:'Engineering admission',university:'University admission',olympiad:'Olympiad',vocational:'Vocational / skills',general:'General examination'};

export default async function ExamWarRoomPage({searchParams}:{searchParams:Promise<{created?:string;cancelled?:string;error?:string}>}) {
  const params=await searchParams;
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

  return <PortalLayout role="student" active="exam-war-room" title="Exam War Room" returnTo="/student">
    <section className="portal-content exam-war-room">
      <header className="exam-war-room-intro">
        <span className="auth-kicker">PERSONALISED EXAM PREPARATION</span>
        <h1>Exam War Room</h1>
        <p className="muted">Build a realistic revision rhythm around your target exam. Your plan prioritises mapped concepts with the weakest verified mastery first; it does not predict or promise an exam result.</p>
      </header>
      {params.created&&<p className="form-success" role="status">Your exam plan has been created.</p>}
      {params.cancelled&&<p className="form-success" role="status">The plan was cancelled and its pending tasks were closed.</p>}
      {params.error&&<p className="form-error" role="alert">We could not complete that request. Check the course, exam date and your active paid access.</p>}

      <section className="exam-plan-builder" aria-labelledby="exam-plan-builder-title">
        <div className="exam-section-heading">
          <div><span className="auth-kicker">START WITH A CLEAR TARGET</span><h2 id="exam-plan-builder-title">Build your revision plan</h2></div>
          <span className="exam-section-index">01 / PLAN</span>
        </div>
        {courses?.length ? <article className="portal-card exam-plan-form-card">
        <form action={createExamWarRoomTarget} className="auth-form exam-war-room-form">
          <label>Course
            <select name="course_id" required>{courses.map(course=><option key={course.id} value={course.id}>{course.title} · {(course.subjects??[]).join(', ')}</option>)}</select>
          </label>
          <label>Target exam
            <select name="target_track" defaultValue="hsc" required>
              {Object.entries(trackLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>Exam date
            <input type="date" name="exam_date" min={minExamDate} max={maxExamDate} required/>
            <small className="muted">Choose a date at least 7 days away, within the next year.</small>
          </label>
          <label>Daily study time (minutes)
            <input type="number" name="daily_minutes" min="15" max="600" step="5" defaultValue="120" required/>
          </label>
          <label>Target score (%)
            <input type="number" name="target_score" min="1" max="100" step="1" defaultValue="85" required/>
          </label>
          <button type="submit">Generate my revision plan</button>
        </form>
      </article> : <article className="portal-card exam-plan-unavailable"><span className="auth-kicker">COURSE ACCESS REQUIRED</span><h3>No active paid course</h3><p className="muted">An active paid course is required to build a course-linked exam plan.</p><Link href="/student">Review your courses</Link></article>}
      </section>

      <section className="exam-plan-history" aria-labelledby="exam-plan-history-title">
        <div className="exam-section-heading">
          <div><span className="auth-kicker">YOUR PREPARATION</span><h2 id="exam-plan-history-title">Exam plans</h2><p className="muted">Track the work scheduled for each target. Counts reflect the saved revision tasks.</p></div>
          <span className="exam-section-index">{(targets??[]).length.toString().padStart(2,'0')} / PLANS</span>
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
                <div><span className="auth-kicker">{trackLabels[target.target_track]??target.target_track}</span>
                  <h3>{courseNames.get(target.course_id)??'Course'} <span aria-hidden="true">·</span> <time dateTime={target.exam_date}>{target.exam_date}</time></h3>
                  <p className="muted">{target.daily_minutes} minutes/day <span aria-hidden="true">·</span> Target {target.target_score}%</p></div>
                <div className="exam-plan-card-actions"><span className="exam-plan-status" data-status={target.status}>{target.status.replaceAll('_',' ')}</span>
                  {target.status==='active'&&<form action={cancelExamWarRoomTarget}><input type="hidden" name="target_id" value={target.id}/><button type="submit" className="quiet-button">Cancel plan</button></form>}
                </div>
              </header>
              <div className="exam-plan-summary" aria-label="Revision task summary">
                <div><strong>{targetTasks.length}</strong><span>Planned</span></div>
                <div><strong>{pending.length}</strong><span>Pending</span></div>
                <div><strong>{completed.length}</strong><span>Completed</span></div>
                <div><strong>{skipped.length}</strong><span>Skipped</span></div>
                <div><strong>{cancelled.length}</strong><span>Cancelled</span></div>
              </div>
              {targetTasks.length===0?<p className="exam-plan-empty muted">No concepts are mapped to this exam track yet. Your teacher can tag published concepts in the knowledge graph.</p>:
                <><ol className="exam-plan-task-list" aria-label="Scheduled revision tasks">{targetTasks.slice(0,30).map(task=><li key={task.id}>
                  <div><b>{task.title}</b><small><time dateTime={task.scheduled_for}>{new Date(task.scheduled_for).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})}</time> <span aria-hidden="true">·</span> Priority {task.priority}/5</small></div>
                  <span className="exam-task-status" data-status={task.status}>{task.status.replaceAll('_',' ')}</span>
                </li>)}</ol>{targetTasks.length>30&&<p className="exam-plan-list-note">Showing the first 30 of {targetTasks.length} scheduled tasks.</p>}</>}
            </article>;
          })}
          {!targets?.length&&<article className="portal-card exam-plan-empty-state"><span className="auth-kicker">NO PLANS YET</span><h3>Your preparation starts with a target</h3><p className="muted">Create a plan above when you are ready. Your saved plans and revision tasks will appear here.</p></article>}
        </div>
      </section>
    </section>
  </PortalLayout>;
}
