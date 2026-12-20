import Link from 'next/link';
import {redirect} from 'next/navigation';
import {PortalLayout} from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import {createClient} from '@/lib/supabase/server';
import {saveAcademyProfile} from '@/app/actions/academy-settings';

export default async function AcademySettings({searchParams}:{searchParams:Promise<{saved?:string;error?:string}>}){
 const params=await searchParams;const { admin } = await getPublicCopy(); const t = admin.settings;const db=await createClient();const {data:{user}}=await db.auth.getUser();if(!user)redirect('/login');
 const {data:actor}=await db.from('profiles').select('role').eq('id',user.id).single();if(actor?.role!=='admin')redirect('/portal');
 const {data:settings}=await db.from('academy_settings').select('academy_name,tagline,contact_phone,whatsapp_phone,contact_email,physical_address,google_maps_url,facebook_url,support_hours').eq('id',1).maybeSingle();
 return <PortalLayout role="admin" active="academy-settings" title={t.title} returnTo="/admin/settings"><section className="portal-content academy-settings-page">
 <div className="studio-heading"><div><span className="auth-kicker">{t.kicker}</span><h1>{t.title}</h1><p className="muted">{t.intro}</p></div><Link className="quiet-button" href="/admin">{t.backDashboard}</Link></div>
 {params.saved&&<p role="status" className="form-success">{t.saved}</p>}{params.error&&<p role="alert" className="form-error">{params.error==='invalid'?t.invalidEntry:t.saveError}</p>}
 <form action={saveAcademyProfile} className="auth-form portal-card">
 <label>{t.academyName}<input name="academy_name" defaultValue={settings?.academy_name??'JMT Academy'} required minLength={2} maxLength={100}/></label>
 <label>{t.tagline}<input name="tagline" defaultValue={settings?.tagline??'Online & Offline Learning'} maxLength={180}/></label>
 <div className="studio-two"><label>{t.officialPhone}<input name="contact_phone" type="tel" defaultValue={settings?.contact_phone??''} placeholder={t.phonePlaceholder}/></label><label>{t.whatsappPhone}<input name="whatsapp_phone" type="tel" defaultValue={settings?.whatsapp_phone??''} placeholder={t.phonePlaceholder}/></label></div>
 <label>{t.officialEmail}<input name="contact_email" type="email" defaultValue={settings?.contact_email??''} placeholder={t.emailPlaceholder}/></label>
 <label>{t.facebookPage}<input name="facebook_url" type="url" defaultValue={settings?.facebook_url??''} placeholder={t.facebookPlaceholder}/></label>
 <label>{t.fullAddress}<input name="physical_address" defaultValue={settings?.physical_address??''} maxLength={500} placeholder={t.addressPlaceholder}/></label>
 <label>{t.mapsLink}<input name="google_maps_url" type="url" defaultValue={settings?.google_maps_url??''} placeholder={t.mapsPlaceholder}/></label>
 <label>{t.supportHours}<input name="support_hours" defaultValue={settings?.support_hours??''} maxLength={180} placeholder={t.hoursPlaceholder}/></label>
 <p className="muted small-note">{t.publishingNote}</p>
 <button className="auth-submit">{t.saveProfile}</button>
 </form>
 </section></PortalLayout>;
}
