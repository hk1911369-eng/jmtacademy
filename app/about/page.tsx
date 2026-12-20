import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import { getPublicCopy } from '@/components/public-copy';
export const revalidate = 3600;
export const metadata = { title: 'About JMT Academy', alternates: { canonical: '/about' }, openGraph: { url: '/about' } };
export default async function About(){const copy=await getPublicCopy();return <main className="portal-shell"><PublicNavigation academyName="JMT Academy" returnTo="/about" /><section className="portal-content public-reading-page about-page"><span className="auth-kicker">{copy.aboutKicker}</span><h1>{copy.aboutTitle}</h1><p>{copy.aboutIntro}</p><p>{copy.aboutPlatform}</p><section id="approach" aria-labelledby="approach-title"><span className="auth-kicker">{copy.approachKicker}</span><h2 id="approach-title">{copy.approachTitle}</h2><p>{copy.approachDesc}</p><p>{copy.formatChoice}</p></section><p>{copy.verificationNote}</p><p><Link href="/courses">{copy.browseCourses}</Link></p></section></main>}
