"use client";

import { useState } from 'react';
import { createWrittenExam } from '@/app/actions/academic';

type Question = { question_type:'mcq'|'short_answer'|'long_answer'; question_text:string; marks:number; options:string[]; correct_option:number; model_answer:string };
const fresh = ():Question => ({question_type:'mcq',question_text:'',marks:1,options:['','','',''],correct_option:0,model_answer:''});

export function WrittenExamBuilder({courses,copy,locale}:{courses:{id:string;title:string}[];copy:Record<string,string>;locale:'en'|'bn'}) {
 const formatNumber=(value:number)=>new Intl.NumberFormat(locale==='bn'?'bn-BD':'en-BD').format(value);
 const [questions,setQuestions]=useState<Question[]>([fresh()]);
 const update=(index:number,patch:Partial<Question>)=>setQuestions(current=>current.map((q,i)=>i===index?{...q,...patch}:q));
 return <form action={createWrittenExam} className="auth-form portal-card">
  <h3>{copy.examBuilderTitle}</h3>
  <label>{copy.course}<select name="course_id" required>{courses.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
  <label>{copy.examTitle}<input name="title" required maxLength={180}/></label>
  <label>{copy.instructions}<textarea name="instructions" rows={3} maxLength={10000}/></label>
  <div className="portal-grid"><label>{copy.opensAt}<input name="starts_at" type="datetime-local"/></label><label>{copy.closesAt}<input name="ends_at" type="datetime-local"/></label></div>
  <input type="hidden" name="questions_json" value={JSON.stringify(questions)}/>
  {questions.map((q,i)=><fieldset className="portal-card" key={i}>
   <legend>{copy.questionNumber} {formatNumber(i+1)}</legend>
   <label>{copy.questionType}<select value={q.question_type} onChange={e=>update(i,{question_type:e.target.value as Question['question_type'],options:e.target.value==='mcq'?['','','','']:[],correct_option:0})}><option value="mcq">MCQ</option><option value="short_answer">{copy.shortAnswer}</option><option value="long_answer">{copy.longAnswer}</option></select></label>
   <label>{copy.questionText}<textarea value={q.question_text} onChange={e=>update(i,{question_text:e.target.value})} rows={3} maxLength={5000} required/></label>
   {q.question_type==='mcq'&&<div className="portal-grid">{q.options.map((o,j)=><label key={j}>{copy.optionLabel} {String.fromCharCode(65+j)}<input value={o} onChange={e=>update(i,{options:q.options.map((v,k)=>k===j?e.target.value:v)})} maxLength={500} required/></label>)}<label>{copy.correctOption}<select value={q.correct_option} onChange={e=>update(i,{correct_option:Number(e.target.value)})}>{q.options.map((_,j)=><option key={j} value={j}>{String.fromCharCode(65+j)}</option>)}</select></label></div>}
   <label>{copy.marks}<input type="number" min="0.5" step="0.5" value={q.marks} onChange={e=>update(i,{marks:Number(e.target.value)})}/></label>
   {q.question_type!=='mcq'&&<label>{copy.modelAnswerGuide}<textarea value={q.model_answer} onChange={e=>update(i,{model_answer:e.target.value})} rows={3} maxLength={5000}/></label>}
   {questions.length>1&&<button type="button" className="quiet-button" onClick={()=>setQuestions(current=>current.filter((_,j)=>j!==i))}>{copy.removeQuestion}</button>}
  </fieldset>)}
  {questions.length<30&&<button type="button" className="quiet-button" onClick={()=>setQuestions(current=>[...current,fresh()])}>+ {copy.addAnotherQuestion}</button>}
  <label className="toggle-label"><input type="checkbox" name="published"/> {copy.publishExamImmediately}</label>
  <button className="auth-submit">{copy.saveWrittenExam}</button>
 </form>;
}
