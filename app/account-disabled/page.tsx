import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { signOut } from '@/app/actions/auth';

export const metadata = { title: 'Account inactive', robots: { index: false, follow: false } };

export default async function AccountDisabled() {\n  const copy = await getPublicCopy(); const t = copy.auth;
  return <main className="auth-shell">
    <section className="auth-card account-status-page">
      <AuthBrandMark /><span className="auth-kicker">{t.accountStatus}</span>
      <h1>{t.disabledTitle}</h1>
      <p className="muted">{t.disabledIntro}</p>
      <p className="muted">{t.disabledHelp}</p>
      <p><Link className="btn" href="/contact">{t.contactAcademy}</Link></p>
      <form action={signOut}><button className="auth-submit" type="submit">{t.signOut}</button></form>
    </section>
  </main>;
}
