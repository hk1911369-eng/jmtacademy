import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicCopy } from '@/components/public-copy';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { CommunityWorkspace } from '@/components/community-workspace';

export const metadata: Metadata = {
  title: 'Learning community prototype | JMT Academy',
  description: 'Bilingual demonstration of subject discussions and a provenance-aware notes library.',
  robots: { index: false, follow: false },
};

export default async function CommunityPage() {
  const { locale } = await getPublicCopy();
  return <div className="min-h-screen">
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link href="/" className="font-semibold tracking-[.16em]">JMT ACADEMY</Link>
      <nav className="flex items-center gap-4 text-sm"><Link href="/help">{locale === 'bn' ? 'সহায়তা' : 'Help centre'}</Link><LocaleSwitcher returnTo="/community" /></nav>
    </header>
    <CommunityWorkspace locale={locale === 'bn' ? 'bn' : 'en'} />
  </div>;
}
