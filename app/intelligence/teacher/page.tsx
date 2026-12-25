import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { AITeacherWorkflow } from '@/components/ai-teacher-workflow';
import './ai-teacher.css';

export const metadata = {
  title: 'JMT AI Teacher',
  description: 'Prepare a curriculum-grounded tutoring request. AI tutoring services are not connected.',
  robots: { index: false, follow: false },
};

export default async function AITeacherPage() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await db.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'student') redirect('/portal');
  const { locale } = await getPublicCopy();

  return (
    <PortalLayout
      role="student"
      active="ai-teacher"
      title={locale === 'bn' ? 'জেএমটি এআই শিক্ষক' : 'JMT AI Teacher'}
      returnTo="/student"
    >
      <AITeacherWorkflow locale={locale === 'bn' ? 'bn' : 'en'} />
    </PortalLayout>
  );
}
