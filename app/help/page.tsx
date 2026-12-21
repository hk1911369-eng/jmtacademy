import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import { getPublicCopy } from '@/components/public-copy';
export const revalidate = 3600;
export const metadata = { title: 'Help centre', alternates: { canonical: '/help' }, openGraph: { url: '/help' } };
export default async function Help(){const copy=await getPublicCopy();return <main className="portal-shell"><PublicNavigation academyName="JMT Academy" returnTo="/help" /><section className="portal-content public-reading-page help-page"><span className="auth-kicker">{copy.contactKicker}</span><h1>{copy.helpTitle}</h1><h3>{copy.faqPrice}</h3><p>{copy.faqPriceDesc}</p><h3>{copy.faqApply}</h3><p>{copy.faqApplyDesc}</p><h3>{copy.faqAccess}</h3><p>{copy.faqAccessDesc}</p><h3>{copy.faqPayment}</h3><p>{copy.faqPaymentDesc}</p><h3>{copy.faqOffline}</h3><p>{copy.faqOfflineDesc}</p><p><Link href="/courses">{copy.browseCoursesShort}</Link> · <Link href="/contact">{copy.contactSupport}</Link> · <Link href="/guardian">{copy.locale === 'bn' ? 'অভিভাবক কর্মক্ষেত্রের প্রিভিউ' : 'Guardian workspace preview'}</Link></p></section></main>}
