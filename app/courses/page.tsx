import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import {createPublicClient} from '@/lib/supabase/public';
import {CourseCatalogue} from '@/components/course-catalogue';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 300;
export const metadata = { title: 'Courses', alternates: { canonical: '/courses' }, openGraph: { url: '/courses' } };

export default async function Courses(){
 const copy=await getPublicCopy();
 const db=createPublicClient();
 const {data}=await db.from('courses').select('id,title,slug,description,programme_group,subjects,cover_image_path,delivery_modes,live_price_bdt,recorded_price_bdt,offline_price_bdt,admission_fee_bdt,teaching_method,schedule_text,enrollment_open').eq('is_published',true).is('archived_at',null).order('sort_order').order('title');
 const courses=(data??[]).map(c=>({...c,cover_image_url:c.cover_image_path?db.storage.from('jmt-course-media').getPublicUrl(c.cover_image_path,{transform:{width:960,height:540,resize:'cover',quality:80}}).data.publicUrl:null}));
 return <main className="portal-shell"><PublicNavigation academyName="JMT Academy" returnTo="/courses" /><section className="portal-content catalogue-page public-course-catalogue"><span className="auth-kicker">{copy.catalogueKicker}</span><h1>{copy.catalogueTitle}</h1><p className="muted">{copy.catalogueDesc}</p><CourseCatalogue courses={courses as any} copy={copy}/></section></main>;
}
