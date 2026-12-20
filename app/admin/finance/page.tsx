import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { createClient } from '@/lib/supabase/server';
import { saveFinanceEntry } from '@/app/actions/finance';

function monthStart(value?: string) {
  if (value && /^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split('-').map(Number);
    if (month >= 1 && month <= 12) return new Date(Date.UTC(year, month - 1, 1));
  }
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit' }).format(new Date()).split('-').map(Number);
  return new Date(Date.UTC(parts[0], parts[1] - 1, 1));
}
function labelMonth(date: Date, locale: 'en' | 'bn') { return date.toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }); }
function todayDhaka() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  return parts.filter(x => ['year','month','day'].includes(x.type)).map(x => x.value).join('-');
}

export default async function FinanceCentre({ searchParams }: { searchParams: Promise<{ month?: string; saved?: string; error?: string }> }) {
  const params = await searchParams;
  const { locale, admin } = await getPublicCopy();
  const t = admin.finance;
  const formatNumber = (value:number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const money = (value:number) => '৳' + formatNumber(Math.round(value));
  const formatDate = (value:string | null | undefined) => value ? new Date(value).toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { timeZone:'Asia/Dhaka' }) : '—';
  const entryTypeLabel = (value:string) => value === 'expense' ? t.expense : value === 'cash_income' ? t.cashIncome : value === 'refund' ? t.refund : value;
  const paymentMethodLabel = (value:string) => value === 'cash' ? t.cash : value === 'bank' ? t.bankTransfer : value === 'bkash' ? t.bkash : value === 'nagad' ? t.nagad : value === 'rocket' ? t.rocket : t.other;
  const start = monthStart(params.month);
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
  const monthKey = start.toISOString().slice(0, 7);
  const startDate = start.toISOString().slice(0, 10);
  const endDate = end.toISOString().slice(0, 10);
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: actor } = await db.from('profiles').select('role').eq('id', user.id).single();
  if (actor?.role !== 'admin') redirect('/portal');

  const startIso = new Date(start.getTime() - 6 * 60 * 60 * 1000).toISOString();
  const endIso = new Date(end.getTime() - 6 * 60 * 60 * 1000).toISOString();
  const [paymentResult,pendingResult,enrollmentResult,courseResult,entryResult,studentResult] = await Promise.all([
    db.from('manual_payment_submissions').select('id,student_id,course_id,provider,payment_kind,billing_period,delivery_mode,amount_bdt,transaction_id,status,created_at,reviewed_at').eq('status', 'approved').gte('reviewed_at', startIso).lt('reviewed_at', endIso).order('reviewed_at', { ascending: false }).limit(10000),
    db.from('manual_payment_submissions').select('id', { count: 'exact', head: true }).eq('status', 'pending_review'),
    db.from('enrollments').select('id,student_id,course_id,status,admission_fee_paid,paid_through').eq('status', 'active').limit(10000),
    db.from('courses').select('id,title,monthly_fee_bdt,admission_fee_bdt').is('archived_at', null).order('title').limit(1000),
    db.from('finance_entries').select('id,entry_type,category,description,amount_bdt,payment_method,reference,entry_date,course_id,student_id,created_at').gte('entry_date', startDate).lt('entry_date', endDate).order('entry_date', { ascending: false }).limit(10000),
    db.from('profiles').select('id,full_name,student_code').eq('role','student').order('full_name').limit(1000),
  ]);
  let payments: any[] | null = paymentResult.data;
  if(paymentResult.error){
    const fallback=await db.from('manual_payment_submissions').select('id,student_id,course_id,provider,payment_kind,billing_period,amount_bdt,transaction_id,status,created_at,reviewed_at').eq('status','approved').gte('reviewed_at',startIso).lt('reviewed_at',endIso).order('reviewed_at',{ascending:false}).limit(10000);
    payments=fallback.data;
  }
  const {count:pendingCount}=pendingResult;const {data:enrollments}=enrollmentResult;
  const {data:courses}=courseResult;const {data:students}=studentResult;
  const entries: any[] | null = entryResult.error ? [] : entryResult.data;
  const received = payments ?? [];
  const manualEntries = entries ?? [];
  const totalIncome = received.reduce((sum, row) => sum + Number(row.amount_bdt || 0), 0);
  const cashIncome = manualEntries.filter(row => row.entry_type === 'cash_income').reduce((sum,row)=>sum+Number(row.amount_bdt||0),0);
  const refunds = manualEntries.filter(row => row.entry_type === 'refund').reduce((sum,row)=>sum+Number(row.amount_bdt||0),0);
  const expenses = manualEntries.filter(row => row.entry_type === 'expense').reduce((sum,row)=>sum+Number(row.amount_bdt||0),0);
  const netCashflow = totalIncome + cashIncome - refunds - expenses;
  const courseMap = new Map((courses ?? []).map(course => [course.id, course]));
  const byCourse = new Map<string, { title: string; count: number; total: number }>();
  const addCourseAmount = (courseId:string, amount:number) => {
    if (!courseId) return;
    const course = courseMap.get(courseId);
    const current = byCourse.get(courseId) ?? { title: course?.title ?? t.archivedUnknownCourse, count: 0, total: 0 };
    current.count += 1; current.total += amount; byCourse.set(courseId,current);
  };
  for (const row of received) addCourseAmount(row.course_id,Number(row.amount_bdt||0));
  for (const row of manualEntries) if (row.course_id && row.entry_type !== 'expense') addCourseAmount(row.course_id,row.entry_type==='refund'?-Number(row.amount_bdt||0):Number(row.amount_bdt||0));
  const lastDayOfMonth = new Date(end.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0,10);
  const dueStudents = (enrollments ?? []).filter(enrollment => !enrollment.paid_through || enrollment.paid_through < lastDayOfMonth).length;
  const studentIds = [...new Set([...received.map(row => row.student_id),...manualEntries.map(row=>row.student_id).filter((id):id is string=>Boolean(id))])];
  const linkedCourseIds = [...new Set([...received.map(row=>row.course_id),...manualEntries.map(row=>row.course_id).filter((id):id is string=>Boolean(id))])];
  const [{ data: paymentStudents }, { data: paymentCourses }] = await Promise.all([
    studentIds.length ? db.from('profiles').select('id,full_name,student_code').in('id', studentIds) : Promise.resolve({ data: [] as { id: string; full_name: string; student_code: string | null }[] }),
    linkedCourseIds.length ? db.from('courses').select('id,title').in('id',linkedCourseIds) : Promise.resolve({ data: [] as {id:string;title:string}[] }),
  ]);
  const studentMap = new Map([...(students??[]),...(paymentStudents??[])].map(row => [row.id,row]));
  const paymentCourseMap = new Map((paymentCourses ?? []).map(row => [row.id, row.title]));

  return <PortalLayout role="admin" active="finance" title={t.title} returnTo="/admin/finance">
    <section className="portal-content finance-centre">
      <div className="studio-heading"><div><span className="auth-kicker">{t.kicker}</span><h1>{t.title}</h1><p className="muted">{t.intro}</p></div><Link className="quiet-button" href="/admin">{t.backDashboard}</Link></div>
      {params.saved&&<p role="status" className="form-success">{t.saved}</p>}
      {params.error&&<p role="alert" className="form-error">{params.error==='invalid'?t.invalidEntry:t.saveError}</p>}
      <form method="get" className="auth-form portal-card" style={{ gridTemplateColumns: '1fr auto', alignItems: 'end', maxWidth: 520 }}>
        <label>{t.reportMonth}<input type="month" name="month" defaultValue={monthKey}/></label>
        <button className="auth-submit" >{t.viewReport}</button>
      </form>
      <p className="muted">{t.reportDescription} {labelMonth(start,locale)}.</p>
      <div className="portal-stats">
        <article><b>{money(totalIncome)}</b><span>{t.verifiedWalletIncome}</span></article>
        <article><b>{money(cashIncome)}</b><span>{t.cashBankIncome}</span></article>
        <article><b>{money(expenses)}</b><span>{t.recordedExpenses}</span></article>
        <article><b>{money(netCashflow)}</b><span>{t.netCashflow}</span></article>
      </div>
      <div className="portal-stats">
        <article><b>{formatNumber(received.length)}</b><span>{t.approvedWalletPayments}</span></article>
        <article><b>{money(refunds)}</b><span>{t.recordedRefunds}</span></article>
        <article><b>{formatNumber(pendingCount ?? 0)}</b><span>{t.paymentsAwaitingReview}</span></article>
        <article><b>{formatNumber(dueStudents)}</b><span>{t.studentsNotPaidThrough}</span></article>
      </div>
      <h2>{t.recordCashBankExpenseRefund}</h2><p className="muted small-note">{t.automaticWalletNote}</p>
      <form action={saveFinanceEntry} className="auth-form portal-card">
        <input type="hidden" name="month" value={monthKey}/>
        <div className="studio-two"><label>{t.entryType}<select name="entry_type" defaultValue="expense"><option value="expense">{t.expense}</option><option value="cash_income">{t.cashIncome}</option><option value="refund">{t.refund}</option></select></label><label>{t.category}<input name="category" required minLength={2} maxLength={80} placeholder={t.categoryPlaceholder}/></label></div>
        <label>{t.description}<textarea name="description" rows={2} required minLength={2} maxLength={500} placeholder={t.descriptionPlaceholder}/></label>
        <div className="studio-two"><label>{t.amount}<input name="amount_bdt" type="number" min="1" max="100000000" step="1" required/></label><label>{t.paymentMethod}<select name="payment_method" defaultValue="cash"><option value="cash">{t.cash}</option><option value="bank">{t.bankTransfer}</option><option value="bkash">{t.bkash}</option><option value="nagad">{t.nagad}</option><option value="rocket">{t.rocket}</option><option value="other">{t.other}</option></select></label></div>
        <div className="studio-two"><label>{t.entryDate}<input name="entry_date" type="date" required defaultValue={todayDhaka()}/></label><label>{t.reference}<input name="reference" maxLength={120} placeholder={t.referencePlaceholder}/></label></div>
        <div className="studio-two"><label>{t.relatedCourse}<select name="course_id" defaultValue=""><option value="">{t.notLinkedCourse}</option>{(courses??[]).map(course=><option key={course.id} value={course.id}>{course.title}</option>)}</select></label><label>{t.relatedStudent}<select name="student_id" defaultValue=""><option value="">{t.notLinkedStudent}</option>{(students??[]).map(student=><option key={student.id} value={student.id}>{student.full_name||t.student}{student.student_code?' · '+student.student_code:''}</option>)}</select></label></div>
        <p className="muted small-note">{t.ledgerAppendOnly}</p>
        <button className="auth-submit">{t.saveEntry}</button>
      </form>
      <h2>{t.courseNetCollections}</h2>
      {byCourse.size === 0 ? <p className="muted">{t.noCourseIncome}</p> : <div className="table-scroll"><table><thead><tr><th>{t.course}</th><th>{t.entries}</th><th>{t.netCollections}</th></tr></thead><tbody>{[...byCourse.values()].sort((a,b)=>b.total-a.total).map((item,index)=><tr key={index}><td>{item.title}</td><td>{item.count}</td><td><b>{money(item.total)}</b></td></tr>)}</tbody></table></div>}
      <h2>{t.cashBankLedger}</h2>
      {manualEntries.length === 0 ? <p className="muted">{t.noLedgerEntries}</p> : <div className="table-scroll"><table><thead><tr><th>{t.date}</th><th>{t.type}</th><th>{t.category}</th><th>{t.description}</th><th>{t.method}</th><th>{t.course}</th><th>{t.student}</th><th>{t.amount}</th><th>{t.reference}</th></tr></thead><tbody>{manualEntries.map(row=><tr key={row.id}><td>{formatDate(row.entry_date)}</td><td>{entryTypeLabel(row.entry_type)}</td><td>{row.category}</td><td>{row.description}</td><td>{paymentMethodLabel(row.payment_method)}</td><td>{row.course_id?paymentCourseMap.get(row.course_id)??t.course:'—'}</td><td>{row.student_id?studentMap.get(row.student_id)?.full_name??t.student:'—'}</td><td>{row.entry_type==='expense'||row.entry_type==='refund'?'−':'+'}{money(Number(row.amount_bdt))}</td><td>{row.reference||'—'}</td></tr>)}</tbody></table></div>}
      <h2>{t.verifiedWalletLedger}</h2>
      {received.length === 0 ? <p className="muted">{t.noVerifiedWalletIncome}</p> : <div className="table-scroll"><table><thead><tr><th>{t.verifiedDate}</th><th>{t.student}</th><th>{t.studentId}</th><th>{t.course}</th><th>{t.paymentType}</th><th>{t.learningFormat}</th><th>{t.wallet}</th><th>{t.amount}</th><th>{t.transaction}</th></tr></thead><tbody>{received.map(row=>{const student=studentMap.get(row.student_id);return <tr key={row.id}><td>{row.reviewed_at ? new Date(row.reviewed_at).toLocaleDateString(locale==='bn'?'bn-BD':'en-GB',{timeZone:'Asia/Dhaka'}) : '—'}</td><td>{student?.full_name ?? t.student}</td><td>{student?.student_code ?? '—'}</td><td>{paymentCourseMap.get(row.course_id) ?? t.course}</td><td>{row.payment_kind === 'initial' ? t.admissionFirstMonth : row.payment_kind === 'monthly' ? t.monthlyTuition : t.legacy}</td><td>{row.delivery_mode==='live_recorded'?t.liveRecorded:row.delivery_mode==='recorded_only'?t.recordedOnly:row.delivery_mode==='offline'?t.offline:t.legacy}</td><td>{row.provider.toUpperCase()}</td><td>{money(Number(row.amount_bdt))}</td><td><code>{row.transaction_id}</code></td></tr>})}</tbody></table></div>}
      <p className="muted small-note">{t.netCashflowExplanation}</p>
      <p><Link className="quiet-button" href={"/api/admin/finance-export?month="+monthKey} >{t.exportFinance}</Link> <Link className="quiet-button" href="/api/admin/student-export" >{t.exportStudents}</Link></p>
    </section>
  </PortalLayout>;
}
