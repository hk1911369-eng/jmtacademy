import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { requestPasswordReset } from '@/app/actions/auth';
export const metadata = { title: 'Forgot Password', robots: { index: false, follow: false } };
export default async function ForgotPassword({searchParams}:{searchParams:Promise<{error?:string;sent?:string}>}){const p=await searchParams;const copy = await getPublicCopy();const t = copy.auth;return <main className="auth-shell"><section className="auth-card auth-recovery-page"><Link href="/login" className="back-link">← {t.backLogin}</Link><AuthBrandMark /><span className="auth-kicker">{t.recoveryKicker}</span><h1>{t.resetTitle}</h1><p className="muted">{t.resetIntro}</p>{p.sent&&<p role="status" className="form-success">{t.resetSent}</p>}{p.error&&<p role="alert" className="form-error">{t.resetError}</p>}<form action={requestPasswordReset} className="auth-form"><label>{t.email}<input name="email" type="email" required autoComplete="email"/></label><button className="auth-submit">{t.sendReset}</button></form></section></main>}
