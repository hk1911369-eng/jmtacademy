import Link from 'next/link';
import Image from 'next/image';
import {createPublicClient} from '@/lib/supabase/public';
import { JmtHeroGraphic } from '@/components/jmt-hero-graphic';
import { PublicNavigation } from '@/components/public-navigation';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 300;
export const metadata = { alternates: { canonical: '/' }, openGraph: { url: '/' } };

export default async function Home(){
 const copy=await getPublicCopy();
 const db=createPublicClient();
 const {data:courses}=await db.from('courses').select('id,title,slug,description,programme_group,subjects,cover_image_path,delivery_modes,live_price_bdt,recorded_price_bdt,offline_price_bdt,admission_fee_bdt,enrollment_open').eq('is_published',true).is('archived_at',null).order('sort_order').order('title').limit(6);
 const {data:academy}=await db.from('academy_settings').select('academy_name,tagline,contact_phone,whatsapp_phone,contact_email,physical_address').eq('id',1).maybeSingle();
 const academyName=academy?.academy_name||'JMT Academy';
 const featured=courses?.[0];
 const heroImage=featured?.cover_image_path?db.storage.from('jmt-course-media').getPublicUrl(featured.cover_image_path,{transform:{width:1200,height:675,resize:'cover',quality:82}}).data.publicUrl:null;
 return <main className="jmt-home">
  <div className="top">{academyName.toUpperCase()} · {copy.locale==='en'?(academy?.tagline||copy.homeTop):copy.homeTop}</div>
  <PublicNavigation academyName={academyName} returnTo="/"/>
  <section className="jmt-hero"><div className="jmt-hero-copy"><span className="eyebrow">{copy.homeEyebrow}</span><h1>{copy.homeTitleOne}<br/><em>{copy.homeTitleTwo}</em></h1><p>{copy.homeDescription}</p><div className="jmt-hero-actions"><Link className="btn" href="/courses">{copy.exploreCourses}</Link><Link className="jmt-secondary" href="/register">{copy.startYourEnrolment}</Link></div><div className="jmt-benefits"><span>✓ {copy.benefitLive}</span><span>✓ {copy.benefitResources}</span><span>✓ {copy.benefitProgress}</span></div></div><div className="jmt-hero-side"><div className="jmt-hero-visual">{heroImage?<Image src={heroImage} alt="JMT Academy featured course" width={1200} height={675} priority sizes="(max-width: 960px) 100vw, 50vw" unoptimized />:<JmtHeroGraphic/>}</div><div className="jmt-floating-note"><b>{copy.flexibleLearning}</b><span>{copy.formatSequence}</span></div></div></section>
  <section className="jmt-program-strip"><div><b>{copy.schoolStage}</b><span>{copy.schoolStageDesc}</span></div><div><b>{copy.higherStage}</b><span>{copy.higherStageDesc}</span></div><div><b>{copy.nextStage}</b><span>{copy.nextStageDesc}</span></div></section>
  <section className="section jmt-courses"><div className="jmt-section-heading"><div><span className="auth-kicker">{copy.findNext}</span><h2>{copy.programmes}</h2><p className="muted">{copy.programmesDesc}</p></div><Link href="/courses">{copy.viewAllCourses}</Link></div><div className="catalogue-grid">{(courses??[]).map(c=>{const image=c.cover_image_path?db.storage.from('jmt-course-media').getPublicUrl(c.cover_image_path,{transform:{width:960,height:540,resize:'cover',quality:80}}).data.publicUrl:null;return <article className="catalogue-card" key={c.id}>{image?<Image src={image} alt={c.title} width={960} height={540} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" unoptimized className="catalogue-cover"/>:<div className="catalogue-placeholder"><span>JMT</span><b>{c.programme_group}</b></div>}<div className="catalogue-card-body"><span className="catalogue-kicker">{c.programme_group}</span><h3>{c.title}</h3><p>{c.description}</p><p className="catalogue-subjects">{(c.subjects??[]).join(' · ')}</p><div className="catalogue-prices">{c.delivery_modes?.includes('live_recorded')&&<span>{copy.monthlyLive} <b>৳{c.live_price_bdt??copy.contactUs}</b></span>}{c.delivery_modes?.includes('recorded_only')&&<span>{copy.monthlyRecorded} <b>৳{c.recorded_price_bdt??copy.contactUs}</b></span>}{c.delivery_modes?.includes('offline')&&<span>{copy.monthlyOffline} <b>৳{c.offline_price_bdt??copy.contactUs}</b></span>}</div><p className="muted">{copy.admissionFee} ৳{c.admission_fee_bdt??0}</p><Link className="btn" href={'/courses/'+c.slug}>{copy.viewCourse}</Link></div></article>})}</div>{!courses?.length&&<p className="muted">{copy.noCourses}</p>}</section>
  <section className="jmt-formats"><div><span className="auth-kicker">{copy.flexible}</span><h2>{copy.formatsTitle}</h2></div><div className="jmt-format-grid"><article><span>01</span><h3>{copy.liveFormat}</h3><p>{copy.liveFormatDesc}</p></article><article><span>02</span><h3>{copy.recordedFormat}</h3><p>{copy.recordedFormatDesc}</p></article><article><span>03</span><h3>{copy.offlineFormat}</h3><p>{copy.offlineFormatDesc}</p></article></div></section>
  <section className="jmt-cta"><span className="auth-kicker">{copy.nextChapter}</span><h2>{copy.ready}</h2><p>{copy.readyDesc}</p><Link className="btn" href="/courses">{copy.findCourse}</Link></section>
  <footer><div>© {new Date().getFullYear()} {academyName} · <Link href="/privacy">{copy.privacy}</Link> · <Link href="/terms">{copy.terms}</Link> · <Link href="/help">{copy.helpCentre}</Link> · <Link href="/contact">{copy.contactAndVisit}</Link></div><div className="muted">{academy?.physical_address||'Online & Offline Learning'}{academy?.contact_phone&&<> · <a href={'tel:'+academy.contact_phone}>{academy.contact_phone}</a></>}{academy?.contact_email&&<> · <a href={'mailto:'+academy.contact_email}>{academy.contact_email}</a></>}</div></footer>
 </main>;
}
