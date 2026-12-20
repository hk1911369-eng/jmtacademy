import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { createClient } from '@/lib/supabase/server';
import {
  saveAcademicSubject, saveLearningConcept, saveConceptPrerequisite, mapLessonToConcept,
} from '@/app/actions/learning-os';

type SearchParams = Promise<{
  saved?: string; error?: string; subject_saved?: string; concept_saved?: string;
  prerequisite_saved?: string; lesson_mapped?: string;
}>;

export default async function LearningGraphPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const { locale, adminLearning } = await getPublicCopy();
  const formatNumber = (value:number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const gradeBandLabel = (value:string) => value === 'primary' ? adminLearning.primary : value === 'secondary' ? adminLearning.secondary : value === 'higher_secondary' ? adminLearning.higherSecondary : value === 'university' ? adminLearning.university : adminLearning.general;
  const messages: Record<string,string> = { subject: adminLearning.subjectError, concept: adminLearning.conceptError, parent: adminLearning.parentError, prerequisite: adminLearning.prerequisiteError, prerequisite_subject: adminLearning.prerequisiteSubjectError, lesson_map: adminLearning.lessonMapError, lesson_subject: adminLearning.lessonSubjectError, subject_mismatch: adminLearning.lessonSubjectError, cycle: adminLearning.cycleError };
  const savedMessages: Record<string,string> = { subject: adminLearning.subjectSaved, concept: adminLearning.conceptSaved, prerequisite: adminLearning.prerequisiteSaved, lesson_map: adminLearning.lessonMapSaved };
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await db.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') redirect('/portal');

  const [subjectResult, conceptResult, prerequisiteResult, courseResult] = await Promise.all([
    db.from('academic_subjects').select('id,name,slug,description').order('name'),
    db.from('learning_concepts').select('id,subject_id,parent_id,title,slug,description,grade_band,exam_tracks,estimated_minutes,is_published').order('title'),
    db.from('concept_prerequisites').select('concept_id,prerequisite_concept_id'),
    db.from('courses').select('id,title').is('archived_at', null).order('title'),
  ]);
  const subjects = subjectResult.data ?? [];
  const concepts = conceptResult.data ?? [];
  const prerequisites = prerequisiteResult.data ?? [];
  const courses = courseResult.data ?? [];
  const subjectNames = new Map(subjects.map(subject => [subject.id, subject.name]));
  const conceptNames = new Map(concepts.map(concept => [concept.id, concept.title]));
  const courseNames = new Map(courses.map(course => [course.id, course.title]));
  const courseIds = courses.map(course => course.id);
  const lessonResult = courseIds.length
    ? await db.from('lessons').select('id,title,course_id').in('course_id', courseIds).order('title').limit(500)
    : { data: [] as {id:string;title:string;course_id:string}[] };
  const lessons = lessonResult.data ?? [];
  const lessonConceptResult = lessons.length
    ? await db.from('lesson_concepts').select('lesson_id,concept_id').in('lesson_id', lessons.map(lesson => lesson.id))
    : { data: [] as {lesson_id:string;concept_id:string}[] };
  const mappedPairs = new Set((lessonConceptResult.data ?? []).map(link => link.lesson_id + ':' + link.concept_id));
  const conceptCountBySubject = new Map<string,number>();
  for (const concept of concepts) conceptCountBySubject.set(concept.subject_id, (conceptCountBySubject.get(concept.subject_id) ?? 0) + 1);

  return <PortalLayout role="admin" active="learning-graph" title={adminLearning.title} returnTo="/admin/learning">
    <section className="portal-content learning-graph-page">
      <div className="studio-heading">
        <div><span className="auth-kicker">{adminLearning.kicker}</span><h1>{adminLearning.title}</h1>
          <p className="muted">{adminLearning.intro}</p></div>
        <Link className="quiet-button" href="/admin/courses">{adminLearning.courseStudio}</Link>
      </div>
      {params.error && <p role="alert" className="form-error">{messages[params.error] ?? adminLearning.genericError}</p>}
      {(params.saved || params.subject_saved || params.concept_saved || params.prerequisite_saved || params.lesson_mapped) &&
        <p role="status" className="form-success">{savedMessages[params.saved || (params.subject_saved ? 'subject' : params.concept_saved ? 'concept' : params.prerequisite_saved ? 'prerequisite' : 'lesson_map')] ?? adminLearning.genericSaved}</p>}

      <div className="learning-graph-stats">
        <article className="portal-card"><strong>{formatNumber(subjects.length)}</strong><span>{adminLearning.subjects}</span></article>
        <article className="portal-card"><strong>{formatNumber(concepts.length)}</strong><span>{adminLearning.concepts}</span></article>
        <article className="portal-card"><strong>{formatNumber(prerequisites.length)}</strong><span>{adminLearning.prerequisiteLinks}</span></article>
        <article className="portal-card"><strong>{formatNumber(mappedPairs.size)}</strong><span>{adminLearning.lessonConnections}</span></article>
      </div>

      <div className="learning-graph-columns">
        <article className="portal-card">
          <h2>{adminLearning.addSubject}</h2>
          <p className="muted">{adminLearning.subjectExamples}</p>
          <form action={saveAcademicSubject} className="auth-form">
            <label>{adminLearning.subjectName}<input name="name" required minLength={2} maxLength={100} placeholder="e.g. Mathematics"/></label>
            <label>{adminLearning.description}<textarea name="description" maxLength={1000} rows={2}/></label>
            <button className="auth-submit">{adminLearning.saveSubject}</button>
          </form>
        </article>

        <article className="portal-card">
          <h2>{adminLearning.addConcept}</h2>
          <p className="muted">{adminLearning.conceptIntro}</p>
          {subjects.length === 0 ? <p className="muted">{adminLearning.addSubjectFirst}</p> :
            <form action={saveLearningConcept} className="auth-form">
              <label>{adminLearning.subject}<select name="subject_id" required>{subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
              <label>{adminLearning.conceptTitle}<input name="title" required minLength={2} maxLength={180} placeholder={adminLearning.conceptTitle}/></label>
              <label>{adminLearning.parentConceptOptional}<select name="parent_id" defaultValue=""><option value="">{adminLearning.topLevelConcept}</option>{concepts.map(concept => <option key={concept.id} value={concept.id}>{subjectNames.get(concept.subject_id)} · {concept.title}</option>)}</select></label>
              <label>{adminLearning.curriculumLevel}<select name="grade_band" defaultValue="general"><option value="primary">{adminLearning.primary}</option><option value="secondary">{adminLearning.secondary}</option><option value="higher_secondary">{adminLearning.higherSecondary}</option><option value="university">{adminLearning.university}</option><option value="general">{adminLearning.general}</option></select></label>
              <label>{adminLearning.examTracks}<input name="exam_tracks" placeholder={adminLearning.examTracksPlaceholder}/></label>
              <label>{adminLearning.estimatedStudyTime}<input name="estimated_minutes" type="number" min="1" max="1440" defaultValue="20"/></label>
              <label>{adminLearning.sortOrder}<input name="sort_order" type="number" min="0" max="100000" defaultValue="0"/></label>
              <label>{adminLearning.description}<textarea name="description" maxLength={4000} rows={3}/></label>
              <label className="toggle-label"><input type="checkbox" name="is_published"/> {adminLearning.publishConcept}</label>
              <button className="auth-submit">{adminLearning.createConcept}</button>
            </form>}
        </article>
      </div>

      <article className="portal-card">
        <h2>{adminLearning.connectPrerequisites}</h2>
        <p className="muted">{adminLearning.prerequisiteIntro}</p>
        {concepts.length < 2 ? <p className="muted">{adminLearning.needTwoConcepts}</p> :
          <form action={saveConceptPrerequisite} className="learning-graph-form">
            <label>{adminLearning.conceptToLearn}<select name="concept_id" required>{concepts.map(concept => <option key={concept.id} value={concept.id}>{subjectNames.get(concept.subject_id)} · {concept.title}</option>)}</select></label>
            <label>{adminLearning.prerequisite}<select name="prerequisite_concept_id" required>{concepts.map(concept => <option key={concept.id} value={concept.id}>{subjectNames.get(concept.subject_id)} · {concept.title}</option>)}</select></label>
            <button className="auth-submit">{adminLearning.addPrerequisite}</button>
          </form>}
        <ul className="learning-graph-edge-list">{prerequisites.map((edge,i)=><li key={edge.concept_id+edge.prerequisite_concept_id}>
          <span>{conceptNames.get(edge.prerequisite_concept_id) ?? adminLearning.conceptFallback}</span><span className="learning-graph-arrow">→</span><b>{conceptNames.get(edge.concept_id) ?? adminLearning.conceptFallback}</b>
        </li>)}</ul>
      </article>

      <article className="portal-card">
        <h2>{adminLearning.mapLessonToConcept}</h2>
        <p className="muted">{adminLearning.mappingIntro}</p>
        {!lessons.length || !concepts.length ? <p className="muted">{adminLearning.mappingPrereq}</p> :
          <form action={mapLessonToConcept} className="learning-graph-form">
            <label>{adminLearning.lesson}<select name="lesson_id" required>{lessons.map(lesson=><option key={lesson.id} value={lesson.id}>{courseNames.get(lesson.course_id)} · {lesson.title}</option>)}</select></label>
            <label>{adminLearning.concept}<select name="concept_id" required>{concepts.map(concept=><option key={concept.id} value={concept.id}>{subjectNames.get(concept.subject_id)} · {concept.title}</option>)}</select></label>
            <label>{adminLearning.relevanceWeight}<input name="relevance_weight" type="number" min="0.01" max="1" step="0.01" defaultValue="1"/></label>
            <button className="auth-submit">{adminLearning.connectLesson}</button>
          </form>}
        <p className="muted small-note">{formatNumber(lessons.length)} {adminLearning.lessonsAvailable} {adminLearning.across} {formatNumber(courses.length)} {adminLearning.activeCourses}. {formatNumber(mappedPairs.size)} {adminLearning.connectionsSaved}</p>
      </article>

      <article className="portal-card">
        <h2>{adminLearning.subjectCatalogue}</h2>
        {subjects.length === 0 ? <p className="muted">{adminLearning.noSubjects} {adminLearning.createFirstSubject}</p> :
          <div className="learning-graph-subjects">{subjects.map(subject=><section key={subject.id}>
            <div><b>{subject.name}</b><small>{subject.slug} · {formatNumber(conceptCountBySubject.get(subject.id) ?? 0)} {adminLearning.concepts}</small></div>
            <ul>{concepts.filter(concept=>concept.subject_id===subject.id).map(concept=><li key={concept.id}>
              <span>{concept.title}</span><small>{gradeBandLabel(concept.grade_band)} · {concept.exam_tracks.join(', ') || adminLearning.general} · {formatNumber(concept.estimated_minutes)} {adminLearning.minutes} · {concept.is_published?adminLearning.published:adminLearning.draft}</small>
            </li>)}</ul>
          </section>)}</div>}
      </article>
    </section>
  </PortalLayout>;
}
