import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { PredictorWorkflow } from '@/components/predictor-workflow';
import './predictor.css';

export const metadata = {
  title: 'Exam Question Predictor',
  description: 'Configure an evidence-aware exam analysis request. Prediction services are not connected.',
  robots: { index: false, follow: false },
};

export default async function PredictorPage() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await db.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'student') redirect('/portal');
  const { locale } = await getPublicCopy();

  return (
    <PortalLayout
      role="student"
      active="exam-predictor"
      title={locale === 'bn' ? 'পরীক্ষার প্রশ্ন পূর্বাভাস' : 'Exam Question Predictor'}
      returnTo="/student"
    >
      <PredictorWorkflow locale={locale === 'bn' ? 'bn' : 'en'} />
    </PortalLayout>
  );
}
