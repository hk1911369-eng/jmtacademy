import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { signIn } from '@/app/actions/auth';
export const metadata = { title: 'Login', robots: { index: false, follow: false } };
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams; const copy = await getPublicCopy(); const t = copy.auth;
 return <main className="auth-shell"><section className="auth-card"><Link href="/" className="back-link">← {t.home}</Link><AuthBrandMark /><span className="auth-kicker">{t.loginKicker}</span><h1>{t.welcome}</h1><p className="muted">{t.loginIntro}</p>{error&&<p role="alert" className="form-error">{error}</p>}<form action={signIn} className="auth-form"><label>{t.email}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>{t.password}<input name="password" type="password" autoComplete="current-password" minLength={8} required placeholder="{t.minimumPassword}" /></label><button className="auth-submit">{t.signIn}</button></form><p className="auth-foot"><Link href="/forgot-password">{t.forgot}</Link></p><p className="auth-foot">{t.newTo} <Link href="/register">{t.createAccount}</Link></p><small className="muted">{t.accessNote}</small></section></main>
}
