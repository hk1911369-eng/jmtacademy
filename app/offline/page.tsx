import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getPublicCopy } from '@/components/public-copy';
import { PortalLayout } from '@/components/portal-layout';
import { OfflineWorkspace } from '@/components/offline-workspace';
import './offline.css';

export const metadata = {
  title: 'Offline learning preview',
  robots: { index: false, follow: false },
};

export default async function OfflinePage() {
  const { locale } = await getPublicCopy();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'student') redirect('/portal');

  return <PortalLayout role="student" active="offline" title={locale === 'bn' ? 'অফলাইন শেখা' : 'Offline learning'} returnTo="/offline">
    <OfflineWorkspace locale={locale} />
  </PortalLayout>;
}
