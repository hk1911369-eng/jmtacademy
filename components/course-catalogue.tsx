'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';

type Course={
 id:string;title:string;slug:string;description:string|null;programme_group:string|null;
 subjects:string[]|null;cover_image_url:string|null;delivery_modes:string[]|null;
 live_price_bdt:number|null;recorded_price_bdt:number|null;offline_price_bdt:number|null;
 admission_fee_bdt:number|null;teaching_method:string|null;schedule_text:string|null;enrollment_open:boolean|null;
};
type CatalogueCopy = {
 searchLabel:string; searchPlaceholder:string; programmeLabel:string; allProgrammes:string;
 formatLabel:string; allFormats:string; clearFilters:string; showing:string; of:string;
 availableCourses:string; noMatches:string; noMatchesDesc:string; showAll:string;
 live:string; recorded:string; offline:string; monthlyLive:string; monthlyRecorded:string;
 monthlyOffline:string; admission:string; viewCourse:string; enrolmentSoon:string;
 otherCourses:string; contactUs:string; locale:'en'|'bn';
};
const programmeLabel = (course: Course, otherCourses:string) => course.programme_group?.trim() || otherCourses;
function price(value:number|null,contactUs:string,locale:'en'|'bn'){return value===null?contactUs:'৳'+Number(value).toLocaleString(locale==='bn'?'bn-BD':'en-BD');}
export function CourseCatalogue({courses,copy}:{courses:Course[];copy:CatalogueCopy}){
 const [search,setSearch]=useState('');const [group,setGroup]=useState('all');const [mode,setMode]=useState('all');
 const groups=useMemo(()=>[...new Set(courses.map(course=>programmeLabel(course,copy.otherCourses)))].sort((a,b)=>a.localeCompare(b)),[courses,copy.otherCourses]);
 const filtered=useMemo(()=>courses.filter(c=>{
  const q=search.trim().toLowerCase();const hay=[c.title,c.description,c.programme_group,...(c.subjects??[])].filter(Boolean).join(' ').toLowerCase();
  return (!q||hay.includes(q))&&(group==='all'||programmeLabel(c,copy.otherCourses)===group)&&(mode==='all'||(c.delivery_modes??[]).includes(mode));
 }),[courses,search,group,mode,copy.otherCourses]);
 return <div className="course-discovery">
  <div className="course-filter-panel">
   <label>{copy.searchLabel}<input type="search" aria-label={copy.searchLabel} value={search} onChange={e=>setSearch(e.target.value)} placeholder={copy.searchPlaceholder}/></label>
   <label>{copy.programmeLabel}<select aria-label={copy.programmeLabel} value={group} onChange={e=>setGroup(e.target.value)}><option value="all">{copy.allProgrammes}</option>{groups.map(x=><option key={x} value={x}>{x}</option>)}</select></label>
   <label>{copy.formatLabel}<select aria-label={copy.formatLabel} value={mode} onChange={e=>setMode(e.target.value)}><option value="all">{copy.allFormats}</option><option value="live_recorded">{copy.live}</option><option value="recorded_only">{copy.recorded}</option><option value="offline">{copy.offline}</option></select></label>
   <button type="button" className="quiet-button" onClick={()=>{setSearch('');setGroup('all');setMode('all');}}>{copy.clearFilters}</button>
  </div>
  <p className="muted course-result-count" aria-live="polite" aria-atomic="true">{copy.showing} {filtered.length} {copy.of} {courses.length} {copy.availableCourses}</p>
  {filtered.length===0?<div className="portal-card"><h2>{copy.noMatches}</h2><p className="muted">{copy.noMatchesDesc}</p><button type="button" className="quiet-button" onClick={()=>{setSearch('');setGroup('all');setMode('all');}}>{copy.showAll}</button></div>:groups.filter(g=>group==='all'||group===g).map(g=>{
   const rows=filtered.filter(c=>programmeLabel(c,copy.otherCourses)===g);if(!rows.length)return null;
   return <section className="catalogue-group" key={g}><h2>{programmeLabel(rows[0],copy.otherCourses)}</h2><div className="catalogue-grid">{rows.map(c=><article className="catalogue-card" key={c.id}>{c.cover_image_url?<Image src={c.cover_image_url} alt={c.title} width={960} height={540} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" unoptimized className="catalogue-cover"/>:<div className="catalogue-placeholder"><span>JMT</span><b>{g}</b></div>}<div className="catalogue-card-body"><span className="catalogue-kicker">{programmeLabel(c,copy.otherCourses)}</span><h3>{c.title}</h3><p>{c.description}</p><p className="catalogue-subjects">{(c.subjects??[]).join(' · ')}</p><div className="catalogue-modes">{(c.delivery_modes??[]).map(m=><span key={m}>{m==='live_recorded'?copy.live:m==='recorded_only'?copy.recorded:m==='offline'?copy.offline:m}</span>)}</div><div className="catalogue-prices">{c.delivery_modes?.includes('live_recorded')&&<span>{copy.monthlyLive} <b>{price(c.live_price_bdt,copy.contactUs,copy.locale)}</b></span>}{c.delivery_modes?.includes('recorded_only')&&<span>{copy.monthlyRecorded} <b>{price(c.recorded_price_bdt,copy.contactUs,copy.locale)}</b></span>}{c.delivery_modes?.includes('offline')&&<span>{copy.monthlyOffline} <b>{price(c.offline_price_bdt,copy.contactUs,copy.locale)}</b></span>}</div><p className="muted">{copy.admission} {price(c.admission_fee_bdt,copy.contactUs,copy.locale)}</p><p className="muted">{c.teaching_method} {c.schedule_text&&' · '+c.schedule_text}</p>{c.enrollment_open?<Link className="btn" href={'/courses/'+c.slug}>{copy.viewCourse}</Link>:<span className="status-pending">{copy.enrolmentSoon}</span>}</div></article>)}</div></section>;
  })}
 </div>;
}
