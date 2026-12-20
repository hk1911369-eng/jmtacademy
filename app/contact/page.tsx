import Link from 'next/link';
import { PublicNavigation } from '@/components/public-navigation';
import {createPublicClient} from '@/lib/supabase/public';
import { getPublicCopy } from '@/components/public-copy';

export const revalidate = 300;
export const metadata = { title: 'Contact', alternates: { canonical: '/contact' }, openGraph: { url: '/contact' } };

export default async function Contact(){
 const copy=await getPublicCopy();
 const db=createPublicClient();const {data:settings}=await db.from('academy_settings').select('academy_name,contact_phone,whatsapp_phone,contact_email,physical_address,google_maps_url,facebook_url,support_hours').eq('id',1).maybeSingle();
 const whatsappDigits=(settings?.whatsapp_phone??'').replace(/\D/g,'').replace(/^0/,'880');
 const hasContact=!!(settings?.contact_phone||settings?.whatsapp_phone||settings?.contact_email||settings?.physical_address||settings?.facebook_url);
 return <main className="portal-shell"><PublicNavigation academyName="JMT Academy" returnTo="/contact" /><section className="portal-content public-reading-page contact-page"><span className="auth-kicker">{copy.contactKicker}</span><h1>{copy.contactTitle}</h1><p className="muted">{copy.contactDesc}</p>
 {!hasContact?<p className="portal-card">{copy.contactMissing}</p>:<div className="portal-grid">
 {settings?.contact_phone&&<article className="portal-card"><h3>{copy.phone}</h3><p><a href={'tel:'+settings.contact_phone}>{settings.contact_phone}</a></p></article>}
 {settings?.whatsapp_phone&&<article className="portal-card"><h3>{copy.whatsapp}</h3><p><a href={'https://wa.me/'+whatsappDigits} target="_blank" rel="noreferrer">{copy.whatsappAction}</a></p></article>}
 {settings?.contact_email&&<article className="portal-card"><h3>{copy.email}</h3><p><a href={'mailto:'+settings.contact_email}>{settings.contact_email}</a></p></article>}
 {settings?.facebook_url&&<article className="portal-card"><h3>{copy.facebook}</h3><p><a href={settings.facebook_url} target="_blank" rel="noreferrer">{copy.facebookAction}</a></p></article>}
 {settings?.support_hours&&<article className="portal-card"><h3>{copy.supportHours}</h3><p>{settings.support_hours}</p></article>}
 {settings?.physical_address&&<article className="portal-card"><h3>{copy.offlineLocation}</h3><p>{settings.physical_address}</p>{settings.google_maps_url&&<p><a href={settings.google_maps_url} target="_blank" rel="noreferrer">{copy.openMap}</a></p>}</article>}
 </div>}
 <p><Link href="/courses">{copy.browseCoursesShort}</Link> · <Link href="/help">{copy.contactHelp}</Link></p></section></main>;
}
