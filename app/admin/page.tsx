import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { updatePaymentSettings } from '@/app/actions/payments';
import { assignTeacher, publishAnnouncement, setCoursePublication } from '@/app/actions/learning';
import { PaymentReviewForm } from '@/components/payment-review-form';

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ review_error?: string; review_success?: string; settings_error?: string; settings_success?: string; assignment_error?: string; assignment_success?: string; announcement_error?: string; announcement_success?: string; course_error?: string; course_success?: string }> }) {
  const params = await searchParams;
  const { locale, admin } = await getPublicCopy();
  const t = admin.dashboard;
  const formatNumber = (value:number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const money = (value:number) => '৳' + formatNumber(Math.round(value));
  const formatDateTime = (value:string) => new Date(value).toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-GB', { timeZone:'Asia/Dhaka' });
  const labelMonth = (value:string | null | undefined) => value ? new Date(value + '-01T00:00:00Z').toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { month:'long', year:'numeric', timeZone:'UTC' }) : '—';
  const paymentKindLabel = (value:string) => value === 'initial' ? t.admissionFirstMonth : value === 'monthly' ? t.monthlyTuition : t.previousPayment;
  const deliveryModeLabel = (value:string | null | undefined) => value === 'live_recorded' ? t.liveRecorded : value === 'recorded_only' ? t.recordedOnly : value === 'offline' ? t.offline : t.previousPayment;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('full_name,role').eq('id', user.id).single();
  if (profile?.role !== 'admin') redirect('/portal');
  const [studentsResult,pendingResult,enrollmentResult,coursesResult,submissionResult,settingsResult,teachersResult,assignmentsResult,noticesResult,auditResult] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    supabase.from('manual_payment_submissions').select('*', { count: 'exact', head: true }).eq('status', 'pending_review'),
    supabase.from('enrollments').select('*',{count:'exact',head:true}).eq('status','active'),
    supabase.from('courses').select('id,title,slug,monthly_fee_bdt,admission_fee_bdt,is_published,delivery_modes,live_price_bdt,recorded_price_bdt,offline_price_bdt,programme_group').is('archived_at',null).order('programme_group').order('title'),
    supabase.from('manual_payment_submissions').select('id,student_id,course_id,provider,payment_kind,billing_period,delivery_mode,fee_monthly_bdt,fee_admission_bdt,amount_bdt,transaction_id,sender_phone,sender_phone_last4,status,created_at,proof_storage_path').eq('status', 'pending_review').order('created_at', { ascending: true }).limit(100),
    supabase.from('private_payment_settings').select('provider,receiving_number,is_enabled').order('provider'),
    supabase.from('profiles').select('id,full_name,role').in('role',['teacher','staff']).order('full_name'),
    supabase.from('course_assignments').select('id,course_id,teacher_id'),
    supabase.from('notices').select('id,title,body,published_at,created_at').order('created_at',{ascending:false}).limit(20),
    supabase.from('audit_logs').select('id,actor_id,action,target_type,target_id,metadata,created_at').order('created_at',{ascending:false}).limit(30),
  ]);
  const {count:students}=studentsResult;const {count:pending}=pendingResult;const {count:enrollments}=enrollmentResult;
  const {data:courses}=coursesResult;const {data:paymentSettings}=settingsResult;const {data:teachers}=teachersResult;
  const {data:assignments}=assignmentsResult;const {data:notices}=noticesResult;const {data:auditLogs}=auditResult;
  let submissions: any[] | null = submissionResult.data;
  if(submissionResult.error){
    const fallback=await supabase.from('manual_payment_submissions').select('id,student_id,course_id,provider,payment_kind,billing_period,amount_bdt,transaction_id,sender_phone,sender_phone_last4,status,created_at').eq('status','pending_review').order('created_at',{ascending:true}).limit(100);
    submissions=fallback.data;
  }
  const studentIds = [...new Set((submissions ?? []).map(p => p.student_id))];
  const courseIds = [...new Set((submissions ?? []).map(p => p.course_id))];
  const auditActorIds=[...new Set((auditLogs??[]).map(row=>row.actor_id).filter((id):id is string=>Boolean(id)))];
  const [{ data: studentsData }, { data: courseData }, {data:auditActors}] = await Promise.all([
    studentIds.length ? supabase.from('profiles').select('id,full_name').in('id', studentIds) : Promise.resolve({ data: [] as { id: string; full_name: string }[] }),
    courseIds.length ? supabase.from('courses').select('id,title').in('id', courseIds) : Promise.resolve({ data: [] as { id: string; title: string }[] }),
    auditActorIds.length ? supabase.from('profiles').select('id,full_name').in('id',auditActorIds) : Promise.resolve({data:[] as {id:string;full_name:string|null}[]}),
  ]);
  const studentNames = new Map((studentsData ?? []).map(s => [s.id, s.full_name] as const));
  const courseNames = new Map((courseData ?? []).map(c => [c.id, c.title] as const));
  const auditActorNames = new Map((auditActors??[]).map(actor=>[actor.id,actor.full_name] as const));
  const proofPaths = [...new Set((submissions ?? []).map(item => item.proof_storage_path).filter((path): path is string => Boolean(path)))];
  const proofLinks = new Map<string,string>();
  if (proofPaths.length) {
    const { data: signedProofs, error } = await supabase.storage.from('payment-proofs').createSignedUrls(proofPaths, 600);
    if (error) console.error('Payment proof signing failed', { code: error.name ?? 'unknown' });
    else for (const item of signedProofs ?? []) {
      if (item.path && item.signedUrl) proofLinks.set(item.path, item.signedUrl);
    }
  }

  return <PortalLayout role="admin" active="overview" title={t.title} returnTo="/admin">
    <section className="portal-content admin-dashboard"><span className="auth-kicker">{t.kicker}</span><h1>{t.heading}</h1><p><Link className="btn" href="/admin/courses">{t.courseStudioLink}</Link></p><p><Link className="btn" href="/admin/learning">{t.curriculumLink}</Link></p><p><Link className="btn" href="/admin/applications">{t.applicationsLink}</Link></p><p><Link className="btn" href="/students/manage">{t.studentsLink}</Link></p><p><a className="btn" href="/api/admin/student-export">{t.studentExportLink}</a></p><p className="muted">{t.welcome}, {profile?.full_name || user.email}. {t.paymentVerificationWarning}</p>
      {params.review_success && <p role="status" className="form-success">{t.reviewSuccess}</p>}
      {params.review_error && <p role="alert" className="form-error">{t.reviewError} {params.review_error}</p>}
      {params.settings_success && <p role="status" className="form-success">{t.paymentSettingsSaved}</p>}
      {params.settings_error && <p role="alert" className="form-error">{t.paymentSettingsError}</p>}
      <div className="portal-stats"><article><b>{students ?? 0}</b><span>{t.studentsMetric}</span></article><article><b>{pending ?? 0}</b><span>{t.pendingMetric}</span></article><article><b>{enrollments ?? 0}</b><span>{t.enrollmentsMetric}</span></article><article><b>{courses?.length ?? 0}</b><span>{t.coursesMetric}</span></article></div>
      <h2 id="audit-log">{t.auditHeading}</h2>
      {(auditLogs??[]).length===0?<p className="muted">{t.noAudit}</p>:<div className="table-scroll"><table><thead><tr><th>{t.time}</th><th>{t.actor}</th><th>{t.action}</th><th>{t.record}</th><th>{t.details}</th></tr></thead><tbody>{(auditLogs??[]).map(row=><tr key={row.id}><td>{new Date(row.created_at).formatDateTime(row.created_at)}</td><td>{auditActorNames.get(row.actor_id)||t.system}</td><td>{row.action.replaceAll('_',' ')}</td><td>{row.target_type} · {row.target_id||'—'}</td><td>{row.metadata?.amount_bdt?('৳'+Number(row.metadata.amount_bdt).toLocaleString('en-BD')):row.metadata?.course_id?courseNames.get(row.metadata.course_id)||t.courseAction:'—'}</td></tr>)}</tbody></table></div>}
      <p className="muted small-note">{t.auditNote}</p>
      <h2 id="payment-reviews">{t.paymentReviewHeading}</h2>
      {(submissions ?? []).length === 0 ? <p className="muted">{t.noPendingPayments}</p> : <div className="portal-grid review-grid">{submissions!.map(p => <article className="portal-card" key={p.id}>
        <span className="auth-kicker">{p.provider.toUpperCase()} · {p.payment_kind === 'initial' ? t.admissionFirstMonth.toUpperCase() : p.payment_kind === 'monthly' ? t.monthlyTuition.toUpperCase() : t.previousPayment.toUpperCase()} · PENDING REVIEW</span><h3>{courseNames.get(p.course_id) ?? t.courseFallback}</h3>
        <p><b>{t.student}:</b> {studentNames.get(p.student_id) || p.student_id.slice(0, 8)}</p><p><b>{t.transactionId}:</b> <code>{p.transaction_id}</code></p><p><b>{t.learningFormat}:</b> {deliveryModeLabel(p.delivery_mode)}</p><p><b>{t.feeBreakdown}:</b> {p.fee_monthly_bdt!==null&&p.fee_monthly_bdt!==undefined?`${t.courseFee} ${money(Number(p.fee_monthly_bdt))} + ${t.admissionFee} ${money(Number(p.fee_admission_bdt??0))}`:t.historicFeeRecord}</p><p><b>{t.billingMonth}:</b> {labelMonth(p.billing_period)}</p><p><b>{t.senderMobile}:</b> {p.sender_phone ?? (p.sender_phone_last4 ? `${t.ending} ${p.sender_phone_last4}` : t.notSupplied)}</p><p><b>{t.amount}:</b> {money(Number(p.amount_bdt))}</p><p><b>{t.paymentProof}:</b> {proofLinks.has(p.proof_storage_path)?<a href={proofLinks.get(p.proof_storage_path)} target="_blank" rel="noopener noreferrer">{t.viewPrivateScreenshot}</a>:t.notAttachedLegacy}</p><p className="muted small-note">Submitted: {new Date(p.created_at).formatDateTime(row.created_at)}</p>
        <PaymentReviewForm submissionId={p.id} copy={t.paymentReview}/>
      </article>)}</div>}
      <h2 id="payment-settings">{t.paymentSettingsHeading}</h2>
      <p className="muted small-note">{t.paymentSettingsNote}</p>
      <div className="portal-grid">{(paymentSettings ?? []).map(setting => <article className="portal-card" key={setting.provider}>
        <h3>{setting.provider.toUpperCase()}</h3>
        <form action={updatePaymentSettings} className="auth-form payment-form">
          <input type="hidden" name="provider" value={setting.provider}/>
          <label>{t.receivingMobile}<input name="receiving_number" defaultValue={setting.receiving_number} inputMode="tel" pattern="(?:\\+?88)?01[3-9][0-9]{8}" maxLength={14} required/></label>
          <label className="toggle-label"><input type="checkbox" name="is_enabled" defaultChecked={setting.is_enabled}/> {t.acceptManualPayments}</label>
          <button className="auth-submit" type="submit">{t.saveProviderSettings}</button>
        </form>
      </article>)}</div>
      <h2 id="teacher-assignments">{t.teacherAssignmentsHeading}</h2>
      {params.assignment_success && <p role="status" className="form-success">{t.teacherAssignmentSaved}</p>}{params.assignment_error && <p role="alert" className="form-error">{t.teacherAssignmentError}</p>}
      <div className="portal-grid">{(courses ?? []).map(c=><article className="portal-card" key={c.id}><h3>{c.title}</h3><p>{c.programme_group} · {(c.delivery_modes??[]).map(deliveryModeLabel).join(' / ')}</p><p>{t.livePrice} {c.live_price_bdt===null?'—':money(Number(c.live_price_bdt))} · {t.recordedPrice} {c.recorded_price_bdt===null?'—':money(Number(c.recorded_price_bdt))} · {t.offlinePrice} {c.offline_price_bdt===null?'—':money(Number(c.offline_price_bdt))}</p><p>{formatNumber((assignments??[]).filter(a=>a.course_id===c.id).length)} {t.assignedTeacherCount}</p><form action={assignTeacher} className="auth-form payment-form"><input type="hidden" name="course_id" value={c.id}/><label>{t.assignTeacherLabel}<select name="teacher_id" required defaultValue=""><option value="" disabled>{t.selectTeacher}</option>{(teachers??[]).map(t=><option key={t.id} value={t.id}>{t.full_name||t.id.slice(0,8)} · {t.role}</option>)}</select></label><button className="auth-submit">{t.assignTeacher}</button></form></article>)}</div>
      <h2 id="announcements">{t.announcementHeading}</h2>
      {params.announcement_success && <p role="status" className="form-success">{t.announcementSaved}</p>}{params.announcement_error && <p role="alert" className="form-error">{t.announcementError}</p>}
      <form action={publishAnnouncement} className="auth-form portal-card"><label>{t.announcementTitle}<input name="title" required maxLength={180}/></label><label>{t.announcementMessage}<textarea name="body" required rows={4} maxLength={10000}/></label><label className="toggle-label"><input type="checkbox" name="published"/> {t.publishNow}</label><button className="auth-submit">{t.saveAnnouncement}</button></form>
      {(notices??[]).length>0 && <div className="portal-grid">{notices!.map(n=><article className="portal-card" key={n.id}><h3>{n.title}</h3><p>{n.body}</p><span className="muted">{n.published_at?t.published:t.draft}</span></article>)}</div>}
      <h2 id="course-configuration">{t.courseConfigHeading}</h2>{params.course_success&&<p className="form-success">{t.publicationSaved}</p>}{params.course_error&&<p className="form-error">{t.courseSettingError}</p>}<div className="portal-grid">{(courses ?? []).map(c => <article className="portal-card" key={c.id}><h3>{c.title}</h3><p>{money(Number(c.admission_fee_bdt??0))} {t.admissionMonthlyFee} {money(Number(c.monthly_fee_bdt??0))} {t.monthlyTuition.toLowerCase()}</p><form action={setCoursePublication} className="auth-form payment-form"><input type="hidden" name="course_id" value={c.id}/><label className="toggle-label"><input type="checkbox" name="published" defaultChecked={c.is_published}/> {t.publishCourse}</label><button className="auth-submit">{t.savePublication}</button></form></article>)}</div>
      <p className="muted small-note">{t.approvalAtomicNote}</p>
    </section></PortalLayout>;
}
