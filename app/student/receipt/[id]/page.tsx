import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PrintButton } from '@/components/print-button';
import { getPublicCopy } from '@/components/public-copy';

export const metadata = { title: 'Payment receipt | JMT Academy', robots: { index: false, follow: false } };

function money(amount: number, locale: 'en' | 'bn') {
  return '৳' + amount.toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-BD');
}

export default async function PaymentReceipt({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { locale } = await getPublicCopy();
  const bn = locale === 'bn';
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');

  const { data: actor } = await db.from('profiles').select('role,full_name,student_code').eq('id', user.id).single();
  const paymentResult = await db.from('manual_payment_submissions')
    .select('id,student_id,course_id,provider,payment_kind,billing_period,delivery_mode,fee_monthly_bdt,fee_admission_bdt,amount_bdt,transaction_id,status,created_at,reviewed_at,reviewed_by')
    .eq('id', id).maybeSingle();
  let payment: any = paymentResult.data;
  if (paymentResult.error) {
    const fallback = await db.from('manual_payment_submissions')
      .select('id,student_id,course_id,provider,payment_kind,billing_period,amount_bdt,transaction_id,status,created_at,reviewed_at,reviewed_by')
      .eq('id', id).maybeSingle();
    payment = fallback.data ? { ...fallback.data, delivery_mode: null, fee_monthly_bdt: null, fee_admission_bdt: null } : null;
  }
  if (!payment || payment.status !== 'approved' || (payment.student_id !== user.id && actor?.role !== 'admin')) notFound();

  const [{ data: student }, { data: course }, { data: academy }] = await Promise.all([
    db.from('profiles').select('full_name,student_code').eq('id', payment.student_id).maybeSingle(),
    db.from('courses').select('title').eq('id', payment.course_id).maybeSingle(),
    db.from('academy_settings').select('academy_name,contact_phone,contact_email,physical_address').eq('id', 1).maybeSingle(),
  ]);

  const mode = payment.delivery_mode === 'live_recorded'
    ? (bn ? 'লাইভ + রেকর্ডেড' : 'Live + Recorded')
    : payment.delivery_mode === 'recorded_only'
      ? (bn ? 'শুধু রেকর্ডেড' : 'Recorded only')
      : payment.delivery_mode === 'offline'
        ? (bn ? 'অফলাইন' : 'Offline')
        : (bn ? 'পুরোনো ধরন' : 'Legacy');
  const type = payment.payment_kind === 'initial'
    ? (bn ? 'ভর্তি + প্রথম মাস' : 'Admission + first month')
    : payment.payment_kind === 'monthly'
      ? (bn ? 'মাসিক টিউশন' : 'Monthly tuition')
      : (bn ? 'পূর্ববর্তী পেমেন্ট' : 'Previous payment');
  const date = payment.reviewed_at
    ? new Date(payment.reviewed_at).toLocaleString(bn ? 'bn-BD' : 'en-GB', { timeZone: 'Asia/Dhaka', dateStyle: 'long', timeStyle: 'short' })
    : '—';

  return (

<main className="portal-shell receipt-shell">
      <header className="portal-header no-print">
        <Link className="brand" href="/student">JMT ACADEMY</Link>
        <Link href="/student#payments">{bn ? 'পেমেন্টের ইতিহাসে ফিরে যান' : 'Back to payment history'}</Link>
      </header>
      <article className="receipt-card" aria-labelledby="receipt-title">
        <header className="receipt-top">
          <div className="receipt-brand-lockup">
            <span className="receipt-monogram" aria-hidden="true">J</span>
            <div>
              <span className="auth-kicker">{bn ? 'অফিশিয়াল পেমেন্ট রসিদ' : 'OFFICIAL PAYMENT RECEIPT'}</span>
              <h1 id="receipt-title">{academy?.academy_name || 'JMT Academy'}</h1>
              <p className="muted">{bn ? 'অনলাইন ও অফলাইন শিক্ষা' : 'Online & Offline Learning'}</p>
            </div>
          </div>
          <span className="receipt-verification"><span aria-hidden="true">✓</span> {bn ? 'পেমেন্ট যাচাইকৃত' : 'Payment verified'}</span>
        </header>

        <section className="receipt-amount" aria-label={bn ? 'প্রাপ্ত পেমেন্টের পরিমাণ' : 'Payment amount received'}>
          <span>{bn ? 'প্রাপ্ত অর্থ' : 'Amount received'}</span>
          <strong>{money(Number(payment.amount_bdt), locale)}</strong>
          <small>{bn ? 'যাচাইকৃত' : 'Verified'} {date}</small>
        </section>

        <section className="receipt-details" aria-labelledby="receipt-details-title">
          <div className="receipt-section-heading">
            <span className="auth-kicker">{bn ? 'লেনদেনের রেকর্ড' : 'TRANSACTION RECORD'}</span>
            <h2 id="receipt-details-title">{bn ? 'পেমেন্টের বিবরণ' : 'Payment details'}</h2>
          </div>
          <dl className="receipt-grid">
            <div><dt>{bn ? 'রসিদের রেফারেন্স' : 'Receipt reference'}</dt><dd>{payment.id.slice(0, 8).toUpperCase()}</dd></div>
            <div><dt>{bn ? 'যাচাইয়ের তারিখ' : 'Verified on'}</dt><dd>{date}</dd></div>
            <div><dt>{bn ? 'শিক্ষার্থী' : 'Student'}</dt><dd>{student?.full_name || (bn ? 'শিক্ষার্থী' : 'Student')}</dd></div>
            <div><dt>{bn ? 'শিক্ষার্থী আইডি' : 'Student ID'}</dt><dd>{student?.student_code || '—'}</dd></div>
            <div><dt>{bn ? 'কোর্স' : 'Course'}</dt><dd>{course?.title || (bn ? 'কোর্স' : 'Course')}</dd></div>
            <div><dt>{bn ? 'শেখার ধরন' : 'Learning format'}</dt><dd>{mode}</dd></div>
            <div><dt>{bn ? 'পেমেন্টের ধরন' : 'Payment type'}</dt><dd>{type}</dd></div>
            {payment.fee_monthly_bdt !== null && payment.fee_monthly_bdt !== undefined && <>
              <div><dt>{bn ? 'মাসিক কোর্স ফি' : 'Monthly course fee'}</dt><dd>{money(Number(payment.fee_monthly_bdt), locale)}</dd></div>
              <div><dt>{bn ? 'এককালীন ভর্তি ফি' : 'One-time admission fee'}</dt><dd>{money(Number(payment.fee_admission_bdt ?? 0), locale)}</dd></div>
            </>}
            <div><dt>{bn ? 'বিলিং সময়কাল' : 'Billing period'}</dt><dd>{payment.billing_period || '—'}</dd></div>
            <div><dt>{bn ? 'পেমেন্ট মাধ্যম' : 'Payment method'}</dt><dd>{String(payment.provider).toUpperCase()}</dd></div>
            <div className="receipt-transaction"><dt>{bn ? 'লেনদেন আইডি' : 'Transaction ID'}</dt><dd>{payment.transaction_id}</dd></div>
          </dl>
        </section>

        <aside className="receipt-note">
          <strong>{bn ? 'গুরুত্বপূর্ণ নোট' : 'Important note'}</strong>
          <p>{bn
            ? 'এই রসিদ নিশ্চিত করে যে JMT Academy পেমেন্ট রেফারেন্সটি পর্যালোচনা করে অনুমোদন করেছে। নিজের রেকর্ডের জন্য এটি সংরক্ষণ করুন। এটি ব্যাংক বা মোবাইল ওয়ালেটের লেনদেন বিবরণী নয়।'
            : 'This receipt confirms that JMT Academy has reviewed and approved the payment reference. Keep it for your records. It is not a bank or mobile-wallet transaction statement.'}</p>
        </aside>

        {(academy?.contact_phone || academy?.contact_email || academy?.physical_address) && (
          <footer className="receipt-contact" aria-label={bn ? 'একাডেমির যোগাযোগের তথ্য' : 'Academy contact details'}>
            {academy?.contact_phone && <p><span>{bn ? 'ফোন' : 'Phone'}</span><b>{academy.contact_phone}</b></p>}
            {academy?.contact_email && <p><span>{bn ? 'ইমেইল' : 'Email'}</span><b>{academy.contact_email}</b></p>}
            {academy?.physical_address && <p><span>{bn ? 'ঠিকানা' : 'Address'}</span><b>{academy.physical_address}</b></p>}
          </footer>
        )}

        <div className="receipt-actions no-print">
          <PrintButton locale={locale}/>
          <Link className="quiet-button" href="/student#payments">{bn ? 'ড্যাশবোর্ডে ফিরে যান' : 'Return to dashboard'}</Link>
        </div>
        <div className="receipt-footer">JMT Academy <span aria-hidden="true">·</span> {bn ? 'অফিশিয়াল যাচাইকৃত পেমেন্ট রসিদ' : 'Official verified payment receipt'}</div>
      </article>
    </main>
  );
}
