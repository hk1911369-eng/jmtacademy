import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicCopy } from '@/components/public-copy';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { GuardianWorkspacePrototype } from '@/components/guardian-workspace-prototype';
import './guardian.css';

export const metadata: Metadata = {
  title: 'Guardian workspace prototype | JMT Academy',
  description: 'Demonstration of consent-aware guardian relationship and scoped access workflows.',
  robots: { index: false, follow: false },
};

export default async function GuardianWorkspacePage() {
  const { locale } = await getPublicCopy();
  return (
    <div className="guardian-shell">
      <div className="guardian-utility">
        <Link href="/">JMT ACADEMY</Link>
        <div><Link href="/help">{locale === 'bn' ? 'সহায়তা' : 'Help centre'}</Link><LocaleSwitcher returnTo="/guardian" /></div>
      </div>
      <GuardianWorkspacePrototype locale={locale === 'bn' ? 'bn' : 'en'} />
    </div>
  );
}
