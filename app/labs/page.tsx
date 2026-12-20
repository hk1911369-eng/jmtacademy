import { redirect } from 'next/navigation';
import { PortalLayout } from '@/components/portal-layout';
import { VirtualLabStudio } from '@/components/virtual-lab-studio';
import { getPublicCopy } from '@/components/public-copy';
import { createClient } from '@/lib/supabase/server';
import { billingMonthEnd, currentBangladeshBillingPeriod } from '@/lib/pricing';

export default async function VirtualLabsPage({ searchParams }: { searchParams: Promise<{ completed?: string; error?: string }> }) {
  const params = await searchParams;
  const { locale } = await getPublicCopy();
  const bn = locale === 'bn';
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await db.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'student') redirect('/portal');

  const periodEnd = billingMonthEnd(currentBangladeshBillingPeriod());
  const { data: enrollments, error } = await db.from('enrollments').select('course_id')
    .eq('student_id', user.id).eq('status', 'active')
    .eq('admission_fee_paid', true).gte('paid_through', periodEnd);
  if (error || !enrollments?.length) redirect('/student?learning_error=labs_access');

  const courseIds = [...new Set(enrollments.map(item => item.course_id))];
  const { data: courses } = await db.from('courses').select('id,title,subjects').in('id', courseIds);
  const subjects = [...new Set((courses ?? []).flatMap(course => course.subjects ?? []))]
    .filter((subject): subject is string => typeof subject === 'string' && subject.trim().length > 0)
    .sort();

  return <PortalLayout role="student" active="labs" title={bn ? "ভার্চুয়াল ল্যাব" : "Virtual labs"} returnTo="/student">
    <section className="portal-content virtual-labs-page">
      <span className="auth-kicker">JMT ACADEMY · {bn ? "অভিজ্ঞতাভিত্তিক শিক্ষা" : "EXPERIENTIAL LEARNING"}</span>
      <h1>{bn ? "ভার্চুয়াল ল্যাব ও সিমুলেশন" : "Virtual labs & simulations"}</h1>
      <p className="muted">{bn ? "বিভিন্ন বিষয়ের জন্য ইন্টার‌্যাক্টিভ শেখার পরিবেশ। চলক পরিবর্তন করুন, ফলাফল পর্যবেক্ষণ করুন এবং প্রতিটি ফলাফলের পেছনের নীতিটি বুঝুন।" : "Interactive learning environments for different subjects. Change variables, observe outcomes and understand the principle behind each result."}</p>
      <p className="virtual-labs-subjects"><b>{bn ? "আপনার ভর্তি করা বিষয়সমূহ:" : "Your enrolled subjects:"}</b> {subjects.length ? subjects.join(' · ') : (bn ? 'আপনার কোর্সসমূহ' : 'Your courses')}</p>
      {params.completed && <p role="status" className="form-success">{bn ? "সিমুলেশনটি আপনার শেখার ইতিহাসে সংরক্ষিত হয়েছে।" : "Simulation recorded in your learning history."}</p>}
      {params.error && <p role="alert" className="form-error">{bn ? "সিমুলেশনটি সংরক্ষণ করা যায়নি। আপনার কোর্সে প্রবেশাধিকার যাচাই করে আবার চেষ্টা করুন।" : "The simulation could not be recorded. Check your course access and try again."}</p>}
      <VirtualLabStudio courses={courses ?? []} subjects={subjects} locale={locale} />
    </section>
  </PortalLayout>;
}
