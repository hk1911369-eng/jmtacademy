import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import Image from 'next/image';
import {createPublicClient} from '@/lib/supabase/public';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 300;
export const dynamicParams = true;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const canonical = '/courses/' + encodeURIComponent(slug);
 return { title: 'Course details', alternates: { canonical }, openGraph: { url: canonical } };
}
const labels:Record<string,string>={live_recorded:'Live classes + recordings',recorded_only:'Recorded-only access',offline:'Offline academy classes'};
export default async function CourseDetails({params}:{params:Promise<{slug:string}>}){
 const copy=await getPublicCopy();
 const {slug}=await params;const db=createPublicClient();
 const {data:c}=await db.from('courses').select('id,title,slug,description,programme_group,subjects,cover_image_path,delivery_modes,live_price_bdt,recorded_price_bdt,offline_price_bdt,admission_fee_bdt,teaching_method,schedule_text,enrollment_open,is_published,capacity').eq('slug',slug).is('archived_at',null).maybeSingle();
 if(!c||!c.is_published)return <main className="portal-shell"><section className="portal-content"><h1>{copy.courseNotFound}</h1><Link href="/courses">{copy.backCourses}</Link></section></main>;
 const {data:academy}=await db.from('academy_settings').select('physical_address,google_maps_url').eq('id',1).maybeSingle();
 const {data:teachers}=await db.rpc('get_public_course_teachers',{p_course_id:c.id});
 const image=c.cover_image_path?db.storage.from('jmt-course-media').getPublicUrl(c.cover_image_path,{transform:{width:1200,height:675,resize:'cover',quality:82}}).data.publicUrl:null;
 const courseOffers=(c.delivery_modes??[]).map((mode:string)=>({mode,price:mode==='live_recorded'?c.live_price_bdt:mode==='recorded_only'?c.recorded_price_bdt:c.offline_price_bdt})).filter((offer:{mode:string;price:number|null})=>offer.price!==null&&offer.price!==undefined).map((offer:{mode:string;price:number|null})=>({'@type':'Offer',priceCurrency:'BDT',price:Number(offer.price),category:labels[offer.mode]??offer.mode}));
 const courseStructuredData={'@context':'https://schema.org','@type':'Course',name:c.title,description:c.description||'JMT Academy course',provider:{'@type':'Organization',name:'JMT Academy'},educationalLevel:c.programme_group,courseMode:(c.delivery_modes??[]).map((mode:string)=>labels[mode]??mode),offers:courseOffers};
 return <main className="portal-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(courseStructuredData).replace(/</g, '\\u003c')}}/><PublicNavigation academyName="JMT Academy" returnTo={"/courses/" + c.slug} /><section className="portal-content course-detail-page public-course-detail"><span className="auth-kicker">{c.programme_group}</span><h1>{c.title}</h1>{image&&<Image src={image} alt={c.title} width={1200} height={675} sizes="(max-width: 900px) 100vw, 900px" loading="lazy" unoptimized className="course-detail-cover"/>}<p className="muted">{c.description}</p><p><b>{copy.subjects}</b> {(c.subjects??[]).join(' · ')}</p><p><b>{copy.teachingMethod}</b> {c.teaching_method||copy.detailsAnnounced}</p><p><b>{copy.schedule}</b> {c.schedule_text||copy.toBeAnnounced}</p>{c.capacity&&<p><b>{copy.availableSeats}</b> {c.capacity}</p>}<h2>{copy.chooseFormat}</h2><div className="portal-grid">{(c.delivery_modes??[]).map((mode:string)=><article className="portal-card" key={mode}><span className="auth-kicker">{mode==='live_recorded'?copy.live:mode==='recorded_only'?copy.recorded:copy.offline}</span><h3>{mode==='live_recorded'?copy.live:mode==='recorded_only'?copy.recorded:copy.offline}</h3><h2>৳{mode==='live_recorded'?c.live_price_bdt??copy.contactUs:mode==='recorded_only'?c.recorded_price_bdt??'Contact us':c.offline_price_bdt??'Contact us'}</h2><p><b>{copy.monthlyFee}</b></p><p><b>{copy.admissionFee}</b> ৳{c.admission_fee_bdt??0}</p><p>{mode==='live_recorded'?copy.courseLiveDesc:mode==='recorded_only'?copy.courseRecordedDesc:copy.courseOfflineDesc}</p>{mode==='offline'&&academy?.physical_address&&<p><b>{copy.academyLocation}</b> {academy.physical_address} {academy.google_maps_url&&<a href={academy.google_maps_url} target="_blank" rel="noreferrer"> · {copy.viewMap}</a>}</p>}{c.enrollment_open?<Link className="btn" href={`/apply?course=${c.slug}&mode=${mode}`}>{copy.applyNow}</Link>:<span className="status-pending">{copy.enrolmentClosed}</span>}</article>)}</div><h2>{copy.teachingTeam}</h2><div className="portal-grid">{(teachers??[]).map((t:{id:string;full_name:string})=><article className="portal-card" key={t.id}><div className="teacher-avatar">{t.full_name?.slice(0,1)||'T'}</div><h3>{t.full_name||'JMT Academy Teacher'}</h3><p>{copy.courseTeacher}</p></article>)}</div><p><Link href="/courses">{copy.backCatalogue}</Link></p></section></main>;
}
