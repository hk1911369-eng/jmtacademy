import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createStudentFollowup, markStudentAttendance, updateStudentFollowupStatus, updateAccountRole, setStudentAccountActive } from '@/app/actions/student-management';
import { currentBangladeshBillingPeriod, billingMonthEnd } from '@/lib/pricing';

type StudentProfile = {
  id: string; student_code: string | null; full_name: string; phone: string | null;
  guardian_name: string | null; guardian_phone: string | null; college_name: string | null;
  location: string | null; avatar_path: string | null; admission_date: string | null;
  date_of_birth: string | null; gender: string | null; blood_group: string | null;
  emergency_contact: string | null; created_at: string; role: string; is_active: boolean;
};

function monthLabel(period: string, locale: 'en' | 'bn') {
  return new Date(period + 'T00:00:00Z').toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
function monthSequence(from: string, through: string) {
  const result: string[] = [];
  const start = new Date(from.slice(0,7) + '-01T00:00:00Z');
  const end = new Date(through.slice(0,7) + '-01T00:00:00Z');
  for (let cursor = start; cursor <= end && result.length < 120; cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth()+1, 1))) {
    result.push(cursor.toISOString().slice(0,10));
  }
  return result;
}

export default async function StudentManagement({searchParams}:{searchParams:Promise<{q?:string;saved?:string;error?:string}>}) {
  const params = await searchParams;
  const { locale, studentManagement: t } = await getPublicCopy();
  const formatNumber = (value:number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const formatDate = (value: string | null | undefined) => value ? new Date(value.slice(0,10) + 'T00:00:00Z').toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' }) : t.notRecorded;
  const statusLabel = (value:string) => value === 'in_progress' ? t.inProgress : value === 'resolved' ? t.resolved : value === 'open' ? t.open : value;
  const priorityLabel = (value:string) => value === 'urgent' ? t.urgent : value === 'high' ? t.high : value === 'low' ? t.low : t.normal;
  const reasonLabel = (value:string) => value === 'homework' ? t.homeworkNotCompleted : value === 'attendance' ? t.attendanceIssue : value === 'academic' ? t.academicPerformance : value === 'illness' ? t.illness : value === 'discipline' ? t.discipline : value === 'guardian_call' ? t.guardianCall : t.other;
  const paymentStatusLabel = (value:string) => value === 'paid' ? t.paid : value === 'pending_review' ? t.pendingReview : value === 'rejected' ? t.rejected : t.due;
  const enrollmentStatusLabel = (value:string) => value === 'active' ? t.enrollmentActive : value === 'pending' ? t.enrollmentPending : value === 'completed' ? t.enrollmentCompleted : value === 'cancelled' ? t.enrollmentCancelled : value;
  const q = (params.q ?? '').trim().slice(0,100);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: actor } = await supabase.from('profiles').select('full_name,role').eq('id',user.id).single();
  const role = actor?.role ?? '';
  if (!['admin','teacher','staff'].includes(role)) redirect('/portal');

  let profiles: StudentProfile[] = [];
  if (q) {
    const normalized = q.replace(/[^0-9]/g,'');
    const lookups = await Promise.all([
      supabase.from('profiles').select('id,student_code,full_name,phone,guardian_name,guardian_phone,college_name,location,avatar_path,admission_date,date_of_birth,gender,blood_group,emergency_contact,created_at,role,is_active').eq('role','student').ilike('student_code',q).limit(30),
      supabase.from('profiles').select('id,student_code,full_name,phone,guardian_name,guardian_phone,college_name,location,avatar_path,admission_date,date_of_birth,gender,blood_group,emergency_contact,created_at,role,is_active').eq('role','student').ilike('full_name','%'+q.replace(/[%_,()]/g,' ')+'%').limit(30),
      ...(normalized.length >= 8 ? [
        supabase.from('profiles').select('id,student_code,full_name,phone,guardian_name,guardian_phone,college_name,location,avatar_path,admission_date,date_of_birth,gender,blood_group,emergency_contact,created_at,role,is_active').eq('role','student').eq('phone',normalized.slice(-11)).limit(30),
        supabase.from('profiles').select('id,student_code,full_name,phone,guardian_name,guardian_phone,college_name,location,avatar_path,admission_date,date_of_birth,gender,blood_group,emergency_contact,created_at,role,is_active').eq('role','student').eq('guardian_phone',normalized.slice(-11)).limit(30),
      ] : []),
    ]);
    const map = new Map<string,StudentProfile>();
    for (const result of lookups) for (const item of (result.data ?? []) as StudentProfile[]) map.set(item.id,item);
    profiles = [...map.values()].filter(p => {
      if (role === 'admin') return true;
      return true; // Database RLS restricts every returned profile to assigned courses.
    }).slice(0,50);
  }

  const studentIds = profiles.map(p=>p.id);
  const enrollmentQuery = role === 'admin'
    ? (studentIds.length ? supabase.from('enrollments').select('id,student_id,course_id,status,starts_at,admission_fee_paid,paid_through').in('student_id',studentIds) : Promise.resolve({data:[] as any[]}))
    : supabase.rpc('get_assigned_student_enrollments',{p_student_ids:studentIds});
  const [{data:enrollments},{data:attendance},{data:followups},{data:learningEvents},{data:masteryRows},{data:mistakeRows},{data:revisionRows}] = await Promise.all([
    enrollmentQuery,
    studentIds.length ? supabase.from('student_attendance').select('id,student_id,course_id,attendance_date,status,note').in('student_id',studentIds).order('attendance_date',{ascending:false}).limit(100) : Promise.resolve({data:[] as any[]}),
    studentIds.length ? supabase.from('student_followups').select('id,student_id,course_id,category,severity,details,guardian_contacted,guardian_call_outcome,follow_up_status,follow_up_date,created_at,created_by').in('student_id',studentIds).order('created_at',{ascending:false}).limit(100) : Promise.resolve({data:[] as any[]}),
    studentIds.length ? supabase.from('learning_events').select('id,student_id,course_id,event_type,occurred_at,concept_id').in('student_id',studentIds).order('occurred_at',{ascending:false}).limit(1000) : Promise.resolve({data:[] as any[]}),
    studentIds.length ? supabase.from('learner_concept_mastery').select('student_id,concept_id,mastery_score,confidence,evidence_count,learning_concepts(title,academic_subjects(name))').in('student_id',studentIds).order('mastery_score',{ascending:true}).limit(1000) : Promise.resolve({data:[] as any[]}),
    studentIds.length ? supabase.from('learner_mistake_memory').select('id,student_id,course_id,concept_id,mistake_type,occurrence_count,last_seen_at').in('student_id',studentIds).order('last_seen_at',{ascending:false}).limit(1000) : Promise.resolve({data:[] as any[]}),
    studentIds.length ? supabase.from('revision_tasks').select('id,student_id,course_id,title,scheduled_for,status,priority').in('student_id',studentIds).eq('status','pending').order('scheduled_for',{ascending:true}).limit(1000) : Promise.resolve({data:[] as any[]}),
  ]);
  type EnrollmentSummary = { id: string; student_id: string; course_id: string; status: string; starts_at: string | null; admission_fee_paid?: boolean | null; paid_through?: string | null };
  const enrollmentRows = (enrollments ?? []) as EnrollmentSummary[];
  const paymentCalendars = role === 'admin' ? await Promise.all(studentIds.map(async id=>{
    const {data}=await supabase.rpc('get_student_payment_calendar',{p_student_id:id});
    return [id,data??[]] as const;
  })) : [];
  const paymentMap=new Map(paymentCalendars);
  const courseIds=[...new Set([...enrollmentRows.map(e=>e.course_id),...paymentCalendars.flatMap(([,items])=>items.map((p:any)=>p.course_id))])];
  const {data:courses}=courseIds.length ? await supabase.from('courses').select('id,title').in('id',courseIds) : {data:[] as any[]};
  const courseNames=new Map((courses??[]).map(c=>[c.id,c.title]));
  const avatarUrls=await Promise.all(profiles.map(async p=>{
    if(!p.avatar_path) return [p.id,null] as const;
    const {data}=await supabase.storage.from('student-avatars').createSignedUrl(p.avatar_path,1800);
    return [p.id,data?.signedUrl??null] as const;
  }));
  const avatarMap=new Map(avatarUrls);
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const currentPeriod=currentBangladeshBillingPeriod();
  const currentEnd=billingMonthEnd(currentPeriod);
  const activityWindowStart=Date.now()-7*24*60*60*1000;

  return <PortalLayout role={role as 'admin' | 'teacher' | 'staff'} active="students" title={t.title} returnTo="/students/manage">
    <section className="portal-content student-records">
      <span className="auth-kicker">{role==='admin'?t.kickerAdmin:t.kickerStaff}</span>
      <h1>{t.heading}</h1>
      <p className="muted">{t.intro}</p>
      {params.saved==='followup'&&<p role="status" className="form-success">{t.followupSaved}</p>}
      {params.saved==='attendance'&&<p role="status" className="form-success">{t.attendanceSaved}</p>}{params.saved==='role'&&<p role="status" className="form-success">{t.roleSaved}</p>}{params.saved==='account'&&<p role="status" className="form-success">{t.accountSaved}</p>}
      {params.error&&<p role="alert" className="form-error">{t.error}</p>}
      <form method="get" role="search" className="auth-form portal-card student-record-search">
        <label>{t.searchLabel}<input name="q" type="search" aria-label={t.searchLabel} defaultValue={q} placeholder={t.searchPlaceholder} autoComplete="off"/></label>
        <button className="auth-submit" >{t.searchButton}</button>
      </form>
      {!q&&<p className="muted">{t.enterSearch}</p>}
      {q&&profiles.length===0&&<p className="muted">{t.noMatches}</p>}
      {profiles.map(student=>{
        const studentEnrollments=enrollmentRows.filter(e=>e.student_id===student.id);
        const calendar=paymentMap.get(student.id)??[];
        const studentNotes=(followups??[]).filter(n=>n.student_id===student.id);
        const studentAttendance=(attendance??[]).filter(a=>a.student_id===student.id);
        const studentEvents=(learningEvents??[]).filter(event=>event.student_id===student.id);
        const studentMastery=(masteryRows??[]).filter(item=>item.student_id===student.id);
        const studentMistakes=(mistakeRows??[]).filter(item=>item.student_id===student.id);
        const studentRevisions=(revisionRows??[]).filter(item=>item.student_id===student.id);
        const recentLearningEvents=studentEvents.filter(event=>new Date(event.occurred_at).getTime()>=activityWindowStart);
        const evidenceBasedWeakTopics=studentMastery.filter(item=>Number(item.evidence_count)>=3&&Number(item.mastery_score)<0.55).slice(0,3);
        const repeatedMistakes=studentMistakes.filter(item=>Number(item.occurrence_count)>=2).slice(0,3);
        const dueRevisionCount=studentRevisions.filter(item=>new Date(item.scheduled_for).getTime()<=Date.now()).length;
        const photo=avatarMap.get(student.id);
        return <article className="portal-card" key={student.id} style={{marginTop:20}}>
          <div style={{display:'flex',gap:18,alignItems:'center',flexWrap:'wrap'}}>
            {photo?<Image src={photo} alt={t.studentProfile} width={86} height={86} unoptimized style={{width:86,height:86,objectFit:'cover',borderRadius:18,border:'1px solid var(--line)'}}/>:<div style={{width:86,height:86,borderRadius:18,background:'#eaf3ff',display:'grid',placeItems:'center',fontSize:30}}>👤</div>}
            <div style={{flex:1,minWidth:220}}>
              <span className="auth-kicker">{t.studentProfile}</span><h2 style={{margin:'4px 0'}}>{student.full_name||t.studentFallback}</h2>
              <b>{student.student_code??t.idPending}</b><p className="muted" style={{margin:'4px 0'}}>{t.accountType}: {student.role==='student'?t.student:student.role==='teacher'?t.teacher:t.staff} · {t.accountStatus}: {student.is_active?t.active:t.inactive} · {t.admitted}: {formatDate(student.admission_date)} · {student.college_name??t.collegeNotAdded}</p>
            </div>
          </div>
          <div className="portal-grid" style={{marginTop:16}}>
            <div><b>{t.studentMobile}</b><p>{student.phone??t.notSupplied}</p><b>{t.guardian}</b><p>{student.guardian_name??t.notSupplied}</p><b>{t.guardianMobile}</b><p>{student.guardian_phone??t.notSupplied}</p></div>
            <div><b>{t.location}</b><p>{student.location??t.notSupplied}</p><b>{t.birthGender}</b><p>{formatDate(student.date_of_birth)} / {student.gender==='male'?t.genderMale:student.gender==='female'?t.genderFemale:student.gender==='other'?t.genderOther:student.gender==='prefer_not_to_say'?t.genderPreferNotToSay:t.notRecorded}</p><b>{t.bloodGroup}</b><p>{student.blood_group??'—'}</p></div>
            <div><b>{t.emergencyContact}</b><p>{student.emergency_contact??'—'}</p><b>{t.accountCreated}</b><p>{new Date(student.created_at).toLocaleDateString(locale==='bn'?'bn-BD':'en-GB',{timeZone:'Asia/Dhaka'})}</p></div>
          </div>
          {role === 'admin' && <>
          <h3>{t.coursesAndPaymentCalendar}</h3>
          {studentEnrollments.length===0?<p className="muted">{t.noEnrollment}</p>:studentEnrollments.map(enrollment=>{
            const coursePayments=calendar.filter((p:any)=>p.course_id===enrollment.course_id);
            const months=monthSequence((enrollment.starts_at??student.admission_date??today).slice(0,10),currentPeriod);
            const pendingMonths=months.filter(month=>coursePayments.some((p:any)=>p.billing_period===month&&p.payment_status==='pending_review')).length;
            const dueMonths=months.filter(month=>!(enrollment.paid_through&&enrollment.paid_through>=billingMonthEnd(month))&&!coursePayments.some((p:any)=>p.billing_period===month&&p.payment_status==='pending_review')).length;
            return <div key={enrollment.id} className="payment-instructions">
              <b>{courseNames.get(enrollment.course_id)??t.courseFallback}</b> · {enrollmentStatusLabel(enrollment.status)} · {t.admissionFeePaid}: {enrollment.admission_fee_paid?t.recordedAsPaid:t.notRecordedAsPaid}
              <p>{t.paidThrough}: <b>{enrollment.paid_through?formatDate(enrollment.paid_through):t.noMonthlyPayment}</b> · {t.pendingReview}: <b>{formatNumber(pendingMonths)}</b> {t.months} · {t.due}: <b>{formatNumber(dueMonths)}</b> {t.months} / ৳{formatNumber(dueMonths*700)}</p>
              <div className="table-scroll"><table><thead><tr><th>{t.month}</th><th>{t.payment}</th><th>{t.amount}</th><th>{t.submitted}</th></tr></thead><tbody>
                {months.map(month=>{
                  const payment=coursePayments.find((p:any)=>p.billing_period===month);
                  const paid=Boolean(enrollment.paid_through&&enrollment.paid_through>=billingMonthEnd(month));
                  const label=paid?t.paid:paymentStatusLabel(payment?.payment_status??'due');
                  return <tr key={month}><td>{monthLabel(month,locale)}</td><td>{label}</td><td>৳{formatNumber(payment?Number(payment.amount_bdt):700)}</td><td>{payment?new Date(payment.submitted_at).toLocaleDateString(locale==='bn'?'bn-BD':'en-GB',{timeZone:'Asia/Dhaka'}):'—'}</td></tr>;
                })}
              </tbody></table></div>
              {enrollment.paid_through&&enrollment.paid_through<currentEnd&&<p className="form-error" title={t.contactOffice}>{t.currentTuitionDue}</p>}
            </div>;
          })}
          {studentEnrollments.length===0&&calendar.length>0&&<><h3>{t.admissionPaymentRequests}</h3><div className="table-scroll"><table><thead><tr><th>{t.course}</th><th>{t.type}</th><th>{t.month}</th><th>{t.amount}</th><th>{t.status}</th></tr></thead><tbody>{calendar.map((payment:any,index:number)=><tr key={index}><td>{courseNames.get(payment.course_id)??t.courseFallback}</td><td>{payment.payment_kind==='admission'?t.admissionPayment:payment.payment_kind==='monthly'?t.monthlyPayment:payment.payment_kind}</td><td>{monthLabel(payment.billing_period,locale)}</td><td>৳{formatNumber(Number(payment.amount_bdt))}</td><td>{paymentStatusLabel(payment.payment_status)}</td></tr>)}</tbody></table></div></>}
          </>}
          {role !== 'admin' && <><h3>{t.enrolledCourses}</h3>{studentEnrollments.length===0?<p className="muted">{t.noEnrollment}</p>:studentEnrollments.map(enrollment=><p key={enrollment.id}><b>{courseNames.get(enrollment.course_id)??t.courseFallback}</b> · {enrollmentStatusLabel(enrollment.status)}</p>)}</>}
          <h3>{t.attendanceRecent}</h3>
          {studentAttendance.length===0?<p className="muted">{t.noAttendance}</p>:<div className="table-scroll"><table><thead><tr><th>{t.date}</th><th>{t.course}</th><th>{t.status}</th><th>{t.note}</th></tr></thead><tbody>{studentAttendance.slice(0,10).map(a=><tr key={a.id}><td>{formatDate(a.attendance_date)}</td><td>{courseNames.get(a.course_id)??t.courseFallback}</td><td>{a.status==='present'?t.present:a.status==='absent'?t.absent:a.status==='late'?t.late:t.excused}</td><td>{a.note??'—'}</td></tr>)}</tbody></table></div>}
          <h3>{t.learningIntelligence} · {t.last7Days}</h3>
          <div className="portal-grid">
            <div className="payment-instructions"><b>{formatNumber(recentLearningEvents.length)}</b><p>{t.recordedActivities}</p></div>
            <div className="payment-instructions"><b>{formatNumber(dueRevisionCount)}</b><p>{t.revisionTasksDue}</p></div>
            <div className="payment-instructions"><b>{formatNumber(studentMastery.length)}</b><p>{t.conceptsWithEvidence}</p></div>
          </div>
          <div className="portal-grid">
            <div className="payment-instructions">
              <b>{t.weakConcepts}</b>
              {evidenceBasedWeakTopics.length===0?<p className="muted">{t.noEvidence}</p>:
                <ul>{evidenceBasedWeakTopics.map(item=>{
                  const concept=Array.isArray(item.learning_concepts)?item.learning_concepts[0]:item.learning_concepts;
                  return <li key={item.concept_id}>{concept?.title??t.learningConceptFallback} · {formatNumber(Math.round(Number(item.mastery_score)*100))}% {t.mastery} · {formatNumber(item.evidence_count)} {t.evidenceItems}</li>;
                })}</ul>}
            </div>
            <div className="payment-instructions">
              <b>{t.repeatedMistakes}</b>
              {repeatedMistakes.length===0?<p className="muted">{t.noMistakes}</p>:
                <ul>{repeatedMistakes.map(item=><li key={item.id}>{item.mistake_type.replace('_',' ')} · {formatNumber(item.occurrence_count)} {t.occurrences} · {courseNames.get(item.course_id)??t.courseFallback}</li>)}</ul>}
            </div>
          </div>
          <p className="muted small-note">{t.learningSignalsNote}</p>
          <h3>{t.followupHistory}</h3>
          {studentNotes.length===0?<p className="muted">{t.noFollowups}</p>:studentNotes.slice(0,10).map(note=><div key={note.id} className="payment-instructions"><b>{reasonLabel(note.category)} · {priorityLabel(note.severity)}</b> · {statusLabel(note.follow_up_status)}<p>{note.details}</p><p className="muted">{t.guardianCalled}: {note.guardian_contacted?t.yes:t.no}{note.guardian_call_outcome?' · '+note.guardian_call_outcome:''} · {new Date(note.created_at).toLocaleString(locale==='bn'?'bn-BD':'en-GB',{timeZone:'Asia/Dhaka'})}</p>{role==='admin'||note.created_by===user.id?<form action={updateStudentFollowupStatus} className="auth-form payment-form"><input type="hidden" name="followup_id" value={note.id}/><label>{t.followupStatus}<select name="follow_up_status" defaultValue={note.follow_up_status}><option value="open">{t.open}</option><option value="in_progress">{t.inProgress}</option><option value="resolved">{t.resolved}</option></select></label><button className="auth-submit" >{t.updateStatus}</button></form>:null}</div>)}
          {role==='admin'&&<form action={setStudentAccountActive} className="auth-form portal-card" style={{marginTop:16}}>
            <input type="hidden" name="profile_id" value={student.id}/>
            <input type="hidden" name="is_active" value={student.is_active?'false':'true'}/>
            <b>{t.accountAccess}</b><p className="muted">{student.is_active?t.activeCanSignIn:t.inactiveBlocked}</p>
            <button className={student.is_active?'quiet-button':'auth-submit'}>{student.is_active?t.deactivate:t.reactivate}</button>
          </form>}
          {role==='admin'&&<form action={updateAccountRole} className="auth-form portal-card" style={{marginTop:16}}><input type="hidden" name="profile_id" value={student.id}/><b>{t.accountRoleManagement}</b><label>{t.role}<select name="role" defaultValue={student.role}><option value="student">{t.student}</option><option value="teacher">{t.teacher}</option><option value="staff">{t.staff}</option></select></label><button className="auth-submit" >{t.saveRole}</button></form>}
          {studentEnrollments.map(enrollment=><div key={enrollment.id} className="portal-grid" style={{marginTop:14}}>
            <form action={markStudentAttendance} className="auth-form portal-card">
              <input type="hidden" name="student_id" value={student.id}/><input type="hidden" name="course_id" value={enrollment.course_id}/>
              <b>{t.markAttendance} · {courseNames.get(enrollment.course_id)}</b>
              <label>{t.attendanceDate}<input name="attendance_date" type="date" defaultValue={today} required/></label>
              <label>{t.status}<select name="status" defaultValue="present"><option value="present">{t.present}</option><option value="absent">{t.absent}</option><option value="late">{t.late}</option><option value="excused">{t.excused}</option></select></label>
              <label>{t.optionalNote}<input name="note" maxLength={500}/></label>
              <button className="auth-submit" >{t.saveAttendance}</button>
            </form>
            <form action={createStudentFollowup} className="auth-form portal-card">
              <input type="hidden" name="student_id" value={student.id}/><input type="hidden" name="course_id" value={enrollment.course_id}/>
              <b>{t.addConcern}</b>
              <label>{t.reason}<select name="category"><option value="homework">{t.homeworkNotCompleted}</option><option value="attendance">{t.attendanceIssue}</option><option value="academic">{t.academicPerformance}</option><option value="illness">{t.illness}</option><option value="discipline">{t.discipline}</option><option value="guardian_call">{t.guardianCall}</option><option value="other">{t.other}</option></select></label>
              <label>{t.priority}<select name="severity"><option value="low">{t.low}</option><option value="normal">{t.normal}</option><option value="high">{t.high}</option><option value="urgent">{t.urgent}</option></select></label>
              <label>{t.details}<textarea name="details" rows={3} required minLength={3} maxLength={4000} placeholder={t.detailsPlaceholder}/></label>
              <label className="toggle-label"><input type="checkbox" name="guardian_contacted"/> {t.guardianWasCalled}</label>
              <label>{t.callResult}<input name="guardian_call_outcome" maxLength={500} placeholder={t.callResultPlaceholder}/></label>
              <label>{t.followupDate}<input name="follow_up_date" type="date"/></label>
              {role==='admin'&&<label className="toggle-label"><input type="checkbox" name="visible_to_student"/> {t.showNoteToStudent}</label>}
              <button className="auth-submit" >{t.saveFollowup}</button>
            </form>
          </div>)}
        </article>;
      })}
      <p className="muted small-note">{t.financialPrivacyNote}</p>
    </section>
  </PortalLayout>;
}
