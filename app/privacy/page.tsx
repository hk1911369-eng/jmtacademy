import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 3600;
export const metadata = {
  title: 'Privacy policy',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy' },
};

export default async function Privacy() {
  const { locale } = await getPublicCopy();
  const bn = locale === 'bn';

  return (
    <main className="portal-shell">
      <PublicNavigation academyName="JMT Academy" returnTo="/privacy" />
      <section className="portal-content public-reading-page legal-page">
        <span className="auth-kicker">JMT ACADEMY</span>
        <h1>{bn ? 'গোপনীয়তা নীতিমালা' : 'Privacy policy'}</h1>
        <p>
          {bn
            ? 'প্ল্যাটফর্মটি একাডেমির সেবা প্রদান এবং ম্যানুয়াল পেমেন্ট যাচাইয়ের জন্য অ্যাকাউন্টের তথ্য, কোর্সের আবেদন, ভর্তি, পাঠের অগ্রগতি, একাডেমিক জমা এবং পেমেন্ট রেফারেন্স-সংক্রান্ত তথ্য প্রক্রিয়াকরণ করে।'
            : 'The platform processes account details, course applications, enrolments, lesson progress, academic submissions and payment reference information to provide academy services and verify manual payments.'}
        </p>
        <p>
          {bn
            ? 'শিক্ষার্থীর যোগাযোগ ও অভিভাবকের তথ্য একাডেমি পরিচালনা এবং প্রাসঙ্গিক শিক্ষার্থী সহায়তার কাজে ব্যবহার করা হয়। অ্যাকাউন্টের ভূমিকা এবং প্ল্যাটফর্মের ডেটাবেস অনুমতি অনুযায়ী এসব তথ্যের প্রবেশাধিকার সীমিত থাকে।'
            : 'Student contact and guardian details are used for academy administration and relevant student support. Access is restricted according to account roles and the platform’s database permissions.'}
        </p>
        <p>
          {bn
            ? 'মোবাইল ওয়ালেটের PIN, পাসওয়ার্ড বা OTP কখনো জমা দেবেন না। পেমেন্ট রেফারেন্স অনুমোদিত প্রশাসকেরা যাচাই করেন। সেবা পরিচালনা ও নিরাপত্তা বজায় রাখতে প্রয়োজন অনুযায়ী অ্যাকাউন্ট ও পেমেন্ট রেকর্ড সংরক্ষণ করা হয়।'
            : 'Wallet PINs, passwords and OTPs must never be submitted. Payment references are reviewed by authorized administrators. Account and payment records are retained as required to operate and secure the service.'}
        </p>
        <p>
          {bn
            ? 'এই নীতিমালাটি খসড়া। প্রকাশের আগে স্থানীয় আইনগত প্রয়োজনীয়তা, প্রকৃত তথ্য সংরক্ষণ পদ্ধতি এবং যোগাযোগের তথ্য যাচাই করতে একাডেমির মালিকের পর্যালোচনা প্রয়োজন।'
            : 'This policy is a draft and must be reviewed by the academy owner for local legal requirements, actual retention practices and contact details before public launch.'}
        </p>
        <p><Link href="/contact">{bn ? 'সহায়তার জন্য যোগাযোগ করুন' : 'Contact support'}</Link></p>
      </section>
    </main>
  );
}
