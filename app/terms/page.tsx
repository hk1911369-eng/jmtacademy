import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 3600;
export const metadata = {
  title: 'Terms and conditions',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms' },
};

export default async function Terms() {
  const { locale } = await getPublicCopy();
  const bn = locale === 'bn';

  return (
    <main className="portal-shell">
      <PublicNavigation academyName="JMT Academy" returnTo="/terms" />
      <section className="portal-content public-reading-page legal-page">
        <span className="auth-kicker">JMT ACADEMY</span>
        <h1>{bn ? 'ব্যবহারের শর্তাবলি' : 'Terms and conditions'}</h1>
        <p>
          {bn
            ? 'শিক্ষার্থীদের অ্যাকাউন্ট তৈরি করতে হবে এবং প্রকাশিত কোর্স ও শেখার ধরন নির্বাচন করে আবেদন জমা দিতে হবে। আবেদন জমা দিলেই ভর্তি নিশ্চিত হয় না। আবেদন এবং প্রয়োজনীয় পেমেন্ট পর্যালোচনার পর একাডেমি ভর্তি, প্রযোজ্য ফি এবং প্রবেশাধিকার নিশ্চিত করবে।'
            : 'Students must create an account and submit an application for a published course and learning format. An application is not an active enrolment. The academy confirms admission, applicable fees and access after reviewing the application and required payment.'}
        </p>
        <p>
          {bn
            ? 'কোর্স ফি এবং অন্তর্ভুক্ত সেবার বিবরণ প্রতিটি কোর্স পৃষ্ঠায় দেখানো হয় এবং Live + Recorded, Recorded-only ও Offline ফরম্যাট অনুযায়ী ভিন্ন হতে পারে। অর্থ পাঠানোর আগে বর্তমান ফি ও পেমেন্ট নির্দেশনা নিশ্চিত করুন।'
            : 'Course fees and included services are shown on each course page and may differ between Live + Recorded, Recorded-only and Offline formats. Students should confirm the current fee and payment instructions before sending money.'}
        </p>
        <p>
          {bn
            ? 'ম্যানুয়াল পেমেন্টের রেফারেন্স অনুমোদিত প্রশাসক স্বাধীনভাবে যাচাই না করা পর্যন্ত অপেক্ষমাণ থাকবে। শিক্ষার্থী পোর্টালে দেখানো নয় এমন কোনো নম্বরে অর্থ পাঠাবেন না; মোবাইল ওয়ালেট PIN, পাসওয়ার্ড বা OTP কাউকে দেবেন না।'
            : 'Manual payment references remain pending until independently verified by an authorized administrator. Never send money to a number that is not shown in the official student portal, and never share wallet PINs, passwords or OTPs.'}
        </p>
        <p>
          {bn
            ? 'শিক্ষার্থীদের লগইন তথ্য গোপন রাখতে হবে এবং অনুমতি ছাড়া সুরক্ষিত কোর্স উপকরণ শেয়ার করা যাবে না। নির্বাচিত শেখার ধরন, সক্রিয় ভর্তি এবং প্রযোজ্য পেমেন্ট অবস্থার ভিত্তিতে কোর্সে প্রবেশাধিকার দেওয়া হয়। একাডেমির অফলাইন শিক্ষানীতি অনুযায়ী সক্রিয় অফলাইন শিক্ষার্থীরা মেক-আপ সহায়তা হিসেবে রেকর্ড করা পাঠ পেতে পারেন।'
            : 'Students must keep their login credentials private and must not share protected course materials without permission. Course access is provided according to the selected learning format, active enrolment and applicable payment status. Active offline learners may receive recorded lessons as make-up support under the academy’s offline learning policy.'}
        </p>
        <p>
          {bn
            ? 'এই খসড়াটি প্রকাশের আগে স্থানীয় আইনগত প্রয়োজনীয়তা, রিফান্ড নীতি, বাতিলের শর্ত এবং একাডেমির প্রকৃত পরিচালন নীতিমালা সম্পর্কে একাডেমির মালিকের পর্যালোচনা প্রয়োজন।'
            : 'This draft requires review by the academy owner for local legal requirements, refund rules, cancellation terms and the academy’s actual operating policies before public launch.'}
        </p>
        <p>
          <Link href="/courses">{bn ? 'কোর্স দেখুন' : 'Browse courses'}</Link>
          {' · '}
          <Link href="/help">{bn ? 'সহায়তা কেন্দ্র' : 'Help centre'}</Link>
        </p>
      </section>
    </main>
  );
}
