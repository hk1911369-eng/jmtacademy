import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { signUp } from '@/app/actions/auth';
export const metadata = { title: 'Register', robots: { index: false, follow: false } };
export default async function Register({searchParams}:{searchParams:Promise<{error?:string;message?:string}>}) {
 const {error,message}=await searchParams; const copy = await getPublicCopy(); const t = copy.auth;
 return <main className="auth-shell"><section className="auth-card"><Link href="/" className="back-link">← {t.backHome}</Link><AuthBrandMark /><span className="auth-kicker">{t.registerKicker}</span><h1>{t.createTitle}</h1><p className="muted">{t.registerIntro}</p>{error&&<p role="alert" className="form-error">{error}</p>}{message&&<p role="status" className="form-success">{message}</p>}<form action={signUp} className="auth-form"><label>{t.fullName}<input name="full_name" autoComplete="name" minLength={2} maxLength={100} required placeholder="{t.yourName}" /></label><label>{t.email}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>{t.phone} <span className="muted">{t.optional}</span><input name="phone" type="tel" autoComplete="tel" pattern="(?:\+?88)?01[3-9][0-9]{8}" placeholder="01XXXXXXXXX" /></label><label>{t.password}<input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="{t.minimumPassword}" /></label><button className="auth-submit">{t.createStudent}</button></form><p className="auth-foot">{t.already} <Link href="/login">Sign in</Link></p><small className="muted">{t.studentRoleNote}</small></section></main>
}
