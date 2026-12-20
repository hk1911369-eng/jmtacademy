import { AuthBrandMark } from '@/components/auth-brand-mark';
import { getPublicCopy } from '@/components/public-copy';
import Link from 'next/link';
import { updatePassword } from '@/app/actions/auth';
export const metadata = { title: 'Reset Password', robots: { index: false, follow: false } };
export default async function ResetPassword({searchParams}:{searchParams:Promise<{error?:string}>}){const p=await searchParams;const copy = await getPublicCopy();const t = copy.auth;return <main className="auth-shell"><section className="auth-card auth-recovery-page"><Link href="/login" className="back-link">← {t.backLogin}</Link><AuthBrandMark /><span className="auth-kicker">{t.recoveryKicker}</span><h1>{t.choosePassword}</h1>{p.error&&<p role="alert" className="form-error">{t.resetExpired}</p>}<form action={updatePassword} className="auth-form"><label>{t.newPassword}<input name="password" type="password" minLength={8} required autoComplete="new-password"/></label><button className="auth-submit">{t.updatePassword}</button></form></section></main>}
