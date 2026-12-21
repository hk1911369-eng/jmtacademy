import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getPublicCopy } from '@/components/public-copy';
import { PortalLayout } from '@/components/portal-layout';
import { ProductivityWorkspace } from '@/components/productivity-workspace';
import './tools.css';

export const metadata = {
  title: 'Academic toolkit | JMT Academy',
  description: 'A focused student workspace for formulas, unit conversion and study sessions.',
  robots: { index: false, follow: false },
};

export default async function ProductivityToolsPage() {
  const { locale } = await getPublicCopy();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'student') redirect('/portal');

  return <PortalLayout role="student" active="tools" title={locale === 'bn' ? 'শিক্ষার টুলকিট' : 'Academic toolkit'} returnTo="/tools">
    <ProductivityWorkspace locale={locale === 'bn' ? 'bn' : 'en'} />
  </PortalLayout>;
}
