import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/actions/auth';

export default async function AccountPendingPage() {
  const copy = await getPublicCopy(); const t = copy.auth;\n  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .maybeSingle();

  return (
    <main className="auth-shell">
      <section className="auth-card account-status-page">
        <AuthBrandMark />
        <span className="auth-kicker">{t.accountSupport}</span>
        <h1>{t.pendingTitle}</h1>
        <p className="muted">
          Your sign-in was accepted, but this account does not currently have
          an active Student, Teacher, Staff, or Admin role.
        </p>
        <p><b>{t.emailLabel}</b> {user.email}</p>
        <p><b>{t.roleLabel}</b> {profile?.role || t.notAssigned}</p>
        <p className="muted">
          Please contact the JMT Academy administrator to check your account
          profile and assign the correct role. This page prevents a repeated
          login redirect.
        </p>
        <form action={signOut}>
          <button className="auth-submit" type="submit">{t.signOut}</button>
        </form>
        <p className="auth-foot"><Link href="/">{t.returnAcademy}</Link></p>
      </section>
    </main>
  );
}
