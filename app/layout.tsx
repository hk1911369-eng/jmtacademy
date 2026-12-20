import type { Metadata } from 'next';
import './globals.css';
import './responsive.css';
import './design-system.css';
import { LocaleDocumentLanguage } from '@/components/locale-document-language';
import { DM_Sans, Playfair_Display, Noto_Sans_Bengali } from 'next/font/google';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const bengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-bengali', display: 'swap' });
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://jmtacademy-web.onrender.com').replace(/\/$/, '');
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'JMT Academy | Online & Offline Learning', template: '%s | JMT Academy' },
  description: 'JMT Academy is a multi-subject learning platform in Bangladesh, supporting school, higher-secondary, admission, university, vocational and skills programmes through flexible online and offline learning.',
  applicationName: 'JMT Academy',
  keywords: ['JMT Academy','Multi-subject learning Bangladesh','Online learning','Offline learning','Physics','Chemistry','Biology','Mathematics','Bangla','English','ICT','University preparation','Vocational education'],
  openGraph: { type: 'website', siteName: 'JMT Academy', title: 'JMT Academy | Multi-Subject Learning', description: 'Structured online and offline learning across school, admission, university, vocational and skills programmes.', locale: 'en_BD' },
  twitter: { card: 'summary', title: 'JMT Academy | Multi-Subject Learning', description: 'Online and offline courses across school, admission, university and vocational programmes.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};
export default function RootLayout({children}:{children:React.ReactNode}){
 const structuredData={ '@context':'https://schema.org','@type':'EducationalOrganization',name:'JMT Academy',url:siteUrl,description:'A multi-subject online and offline learning platform in Bangladesh for school, higher-secondary, admission, university, vocational and skills education.',areaServed:{'@type':'Country',name:'Bangladesh'},knowsAbout:['Physics','Chemistry','Biology','Mathematics','Bangla','English','ICT','Business studies','Humanities','University preparation','Vocational education','Skills training','Online learning','Offline learning'],hasOfferCatalog:{'@type':'OfferCatalog',name:'JMT Academy Courses',url:siteUrl+'/courses'}};
 return <html lang="bn"><head><script id="jmt-locale-init" dangerouslySetInnerHTML={{__html:"var c=document.cookie.split(';').map(function(v){return v.trim()});var l=c.find(function(v){return v.indexOf('jmt_locale=')===0})||c.find(function(v){return v.indexOf('skc_locale=')===0});document.documentElement.lang=l==='jmt_locale=en'||l==='skc_locale=en'?'en':'bn';"}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\\u003c')}} /></head><body className={`${dmSans.variable} ${playfair.variable} ${bengali.variable}`}><LocaleDocumentLanguage />{children}</body></html>;
}
