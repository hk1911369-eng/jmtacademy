import { PortalLayout } from '@/components/portal-layout';
import { getPublicCopy } from '@/components/public-copy';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { LessonResourceAccess } from '@/components/lesson-resource-access';
import { createClient } from '@/lib/supabase/server';
import { billingMonthEnd, currentBangladeshBillingPeriod } from '@/lib/pricing';
import {
  markLessonComplete, postLessonDiscussion, toggleLessonReaction, toggleLessonBookmark, pinLessonDiscussion,
} from '@/app/actions/learning';

type Resource = {
  id: string; lesson_id: string; file_name: string; mime_type: string; file_size: number;
  resource_type: string; caption: string; downloadable: boolean; storage_path: string;
};

export default async function LearningPage({
  params, searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ progress_saved?: string; progress_error?: string; q?: string; discussion_error?: string; reaction_error?: string; bookmark_error?: string }>;
}) {
  const { courseId } = await params;
  const { locale, learning } = await getPublicCopy();
  const query = await searchParams;
  const search = (query.q ?? '').trim().toLowerCase();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [{ data: profile }, { data: course }, { data: enrollment }] = await Promise.all([
    supabase.from('profiles').select('role').eq('id', user.id).single(),
    supabase.from('courses').select('id,title,description').eq('id', courseId).maybeSingle(),
    supabase.from('enrollments').select('status,delivery_mode,admission_fee_paid,paid_through').eq('student_id', user.id).eq('course_id', courseId).maybeSingle(),
  ]);
  if (!course) notFound();
  const isStaff = ['admin', 'teacher', 'staff'].includes(profile?.role ?? '');
  const currentPaidThrough = enrollment?.paid_through && enrollment.paid_through >= billingMonthEnd(currentBangladeshBillingPeriod());
  if (!isStaff && enrollment?.status !== 'active') redirect('/student?learning_error=not_enrolled');
  if (!isStaff && (!enrollment?.admission_fee_paid || !currentPaidThrough)) redirect('/student?learning_error=payment_due');
  const portalRole = profile?.role === 'admin' ? 'admin' : profile?.role === 'teacher' ? 'teacher' : profile?.role === 'staff' ? 'staff' : 'student';

  const [{ data: lessons }, { data: progress }, { data: chapters }, { data: bookmarks }] = await Promise.all([
    supabase.from('lessons').select('id,title,description,content,video_url,position,is_published,chapter_id').eq('course_id', courseId).eq('is_published', true).order('position'),
    supabase.from('lesson_progress').select('lesson_id,completed').eq('student_id', user.id),
    supabase.from('chapters').select('id,title,sort_order').eq('course_id', courseId).eq('published', true).order('sort_order'),
    supabase.from('lesson_bookmarks').select('lesson_id').eq('student_id', user.id),
  ]);
  const lessonIds = (lessons ?? []).map(l => l.id);
  const [{ data: rawResources }, { data: discussions }] = lessonIds.length ? await Promise.all([
    supabase.from('lesson_resources').select('id,lesson_id,file_name,mime_type,file_size,resource_type,caption,downloadable,storage_path').in('lesson_id', lessonIds).order('created_at'),
    supabase.from('lesson_discussions').select('id,lesson_id,parent_id,author_id,author_name,body,is_pinned,created_at').in('lesson_id', lessonIds).order('created_at'),
  ]) : [{ data: [] as Resource[] }, { data: [] as any[] }];
  const authorIds = [...new Set((discussions ?? []).map((d: any) => d.author_id))];
  const { data: authorProfiles } = authorIds.length
    ? await supabase.from('profiles').select('id,role').in('id', authorIds)
    : { data: [] as any[] };
  const authorRoles = new Map((authorProfiles ?? []).map((p: any) => [p.id, p.role]));
  const discussionIds = (discussions ?? []).map(d => d.id);
  const { data: reactions } = discussionIds.length
    ? await supabase.from('lesson_discussion_reactions').select('discussion_id,user_id,reaction').in('discussion_id', discussionIds)
    : { data: [] as any[] };

  const resources = (rawResources ?? []).map((r: Resource) => ({
    ...r, file_name: r.file_name.replace(/sanjay[-_ ]*kumar[-_ ]*chemistry/ig, 'JMT Academy'),
  }));

  const publishedLessonIds = new Set(lessonIds);
  // Progress is fetched for the learner; scope this course's completion count to its published lessons.
  const done = new Set((progress ?? []).filter(p => p.completed && publishedLessonIds.has(p.lesson_id)).map(p => p.lesson_id));
  const courseProgress = lessons?.length ? Math.round(done.size / lessons.length * 100) : 0;
  const saved = new Set((bookmarks ?? []).map(b => b.lesson_id));
  const chapterNames = new Map((chapters ?? []).map((ch: any) => [ch.id, ch.title] as const));
  const reactionSummary = (discussionId: string, reaction: string) => ({
    count: (reactions ?? []).filter((r: any) => r.discussion_id === discussionId && r.reaction === reaction).length,
    mine: (reactions ?? []).some((r: any) => r.discussion_id === discussionId && r.reaction === reaction && r.user_id === user.id),
  });
  const filteredLessons = (lessons ?? []).filter(l => {
    if (!search) return true;
    const attached = resources.filter(r => r.lesson_id === l.id).map(r => r.file_name + ' ' + r.caption).join(' ');
    return (l.title + ' ' + l.description + ' ' + l.content + ' ' + attached).toLowerCase().includes(search);
  });
  const discussionError = query.discussion_error || query.reaction_error || query.bookmark_error;
  const formatCount = (value: number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD').format(value);
  const formatFileSize = (bytes: number) => new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(bytes / 1024 / 1024);
  const formatDiscussionDate = (value: string) => new Date(value).toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-BD', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dhaka' });

  return (
    <PortalLayout role={portalRole} active="learning" title={course.title} returnTo={isStaff ? '/teacher' : '/student'}>
      <section className="portal-content">
        <span className="auth-kicker">{learning.kicker}</span>
        <h1>{course.title}</h1>
        <p className="muted">{course.description}</p>
        {query.progress_saved && <p className="form-success">{learning.progressSaved}</p>}
        {query.progress_error && <p className="form-error">{learning.progressError}</p>}
        {discussionError && <p className="form-error">{discussionError === 'rate_limit' ? learning.rateLimit : learning.actionFailed}</p>}
        <section className="course-learning-progress" aria-label={learning.courseProgress}>
          <div className="course-learning-progress-copy">
            <div><span className="auth-kicker">{learning.yourProgress}</span><h2>{learning.progressTitle}</h2></div>
            <strong>{formatCount(courseProgress)}%</strong>
          </div>
          <div className="course-progress-track" role="progressbar" aria-label={learning.publishedLessonCompletion} aria-valuemin={0} aria-valuemax={100} aria-valuenow={courseProgress}>
            <span style={{ width: courseProgress + '%' }}/>
          </div>
          <div className="course-learning-progress-meta">
            <span>{formatCount(done.size)} / {formatCount(lessons?.length ?? 0)} {learning.lessonsCompleted}</span>
            <span>{formatCount(resources.length)} {learning.studyFilesAvailable}</span>
          </div>
        </section>

        <form method="get" className="lesson-search">
          <input name="q" defaultValue={query.q ?? ''} placeholder={learning.searchPlaceholder} aria-label={learning.searchMaterials}/>
          <button className="auth-submit">{learning.search}</button>
          {search && <Link href={'/learn/' + courseId}>{learning.clear}</Link>}
        </form>

        {!filteredLessons.length && <p className="muted">{search ? learning.noSearchMatches : learning.noLessonsPublished}</p>}
        {!!filteredLessons.length && <nav className="lesson-outline" aria-labelledby="course-outline-title">
          <div className="lesson-outline-heading">
            <div><span className="auth-kicker">{learning.courseMap}</span><h2 id="course-outline-title">{learning.courseOutline}</h2></div>
            <span className="lesson-outline-count">{formatCount(filteredLessons.length)} {filteredLessons.length === 1 ? learning.lesson : learning.lessons}</span>
          </div>
          <ol>
            {filteredLessons.map(l => <li key={l.id}>
              <Link href={'#lesson-' + l.id}>
                <span className="lesson-outline-copy"><span>{l.title}</span><small>{l.chapter_id ? chapterNames.get(l.chapter_id) ?? learning.lesson : learning.lesson} · {l.position}</small></span>
                <span className={done.has(l.id) ? 'lesson-outline-status is-complete' : 'lesson-outline-status'}>{done.has(l.id) ? learning.completed : learning.notCompleted}</span>
              </Link>
            </li>)}
          </ol>
        </nav>}

        <div className="learning-list">
          {filteredLessons.map(l => {
            const lessonResources = resources.filter(r => r.lesson_id === l.id);
            const lessonDiscussions = (discussions ?? []).filter(d => d.lesson_id === l.id);
            const roots = lessonDiscussions.filter(d => !d.parent_id);
            return (
              <article className="portal-card learning-lesson" id={'lesson-' + l.id} key={l.id}>
                <span className="auth-kicker">{l.chapter_id ? chapterNames.get(l.chapter_id) ?? learning.lesson.toUpperCase() : learning.lesson.toUpperCase()} · {formatCount(l.position)}</span>
                <h2>{l.title}</h2>
                {l.description && <p>{l.description}</p>}
                {l.content && <div className="lesson-content">{l.content.split('\n').map((line: string, i: number) => <p key={i}>{line}</p>)}</div>}
                {l.video_url && <div className="lesson-video jmt-video-player"><div className="video-brand"><span>J</span><b>JMT ACADEMY</b><small>{learning.officialPlayer}</small></div><video controls playsInline preload="metadata" src={l.video_url}>{learning.videoUnsupported}</video></div>}

                {!!lessonResources.length && <section className="lesson-materials">
                  <h3>{learning.classMaterials}</h3>
                  {lessonResources.map(r => <div className="resource-card" key={r.id}>
                    <div className="resource-meta">
                      <b>{r.file_name}</b>
                      <span>{r.resource_type.toUpperCase()} · {formatFileSize(Number(r.file_size))} MB</span>
                      {r.caption && <small>{r.caption}</small>}
                    </div>
                    <LessonResourceAccess resource={{ id: r.id, file_name: r.file_name, resource_type: r.resource_type, downloadable: r.downloadable }}/>
                  </div>)}
                </section>}

                <div className="lesson-actions">
                  <form action={toggleLessonBookmark}>
                    <input type="hidden" name="lesson_id" value={l.id}/>
                    <input type="hidden" name="course_id" value={courseId}/>
                    <button className="quiet-button">{saved.has(l.id) ? learning.savedLesson : learning.saveLesson}</button>
                  </form>
                  <span>{done.has(l.id) ? <span className="status-approved">{learning.completed}</span> : <span className="status-pending">{learning.notCompleted}</span>}</span>
                  {!done.has(l.id) && <form action={markLessonComplete}>
                    <input type="hidden" name="lesson_id" value={l.id}/>
                    <input type="hidden" name="course_id" value={courseId}/>
                    <button className="auth-submit">{learning.markCompleted}</button>
                  </form>}
                </div>

                <section className="lesson-discussion" id={'discussion-' + l.id}>
                  <h3>{learning.discussionTitle}</h3>
                  <p className="muted">{learning.discussionIntro}</p>
                  {roots.map(d => {
                    const replies = lessonDiscussions.filter(reply => reply.parent_id === d.id);
                    const like = reactionSummary(d.id, 'like');
                    const love = reactionSummary(d.id, 'love');
                    const helpful = reactionSummary(d.id, 'helpful');
                    return <div className="discussion-post" key={d.id}>
                      <div className="discussion-author"><b>{d.author_name || learning.member}</b>{['teacher','staff'].includes(authorRoles.get(d.author_id) ?? '') && <span className="status-approved">{learning.teacher}</span>}<small>{formatDiscussionDate(d.created_at)}{d.is_pinned ? ' · ' + learning.pinned : ''}</small>{isStaff && <form action={pinLessonDiscussion}><input type="hidden" name="discussion_id" value={d.id}/><input type="hidden" name="course_id" value={courseId}/><input type="hidden" name="pinned" value={String(!d.is_pinned)}/><button className="quiet-button">{d.is_pinned ? learning.unpin : learning.pinComment}</button></form>}</div>
                      <p>{d.body}</p>
                      <div className="reaction-row">
                        {(['like','love','helpful'] as const).map(kind => {
                          const item = kind === 'like' ? like : kind === 'love' ? love : helpful;
                          const label = kind === 'like' ? learning.like : kind === 'love' ? learning.love : learning.helpful;
                          return <form action={toggleLessonReaction} key={kind}>
                            <input type="hidden" name="discussion_id" value={d.id}/>
                            <input type="hidden" name="reaction" value={kind}/>
                            <button className={item.mine ? 'reaction-active' : 'reaction-button'}>{label} · {formatCount(item.count)}</button>
                          </form>;
                        })}
                      </div>
                      {replies.map(reply => <div className="discussion-reply" key={reply.id}>
                        <b>{reply.author_name || learning.member}</b>{['teacher','staff'].includes(authorRoles.get(reply.author_id) ?? '') && <span className="status-approved">{learning.teacher}</span>}<p>{reply.body}</p>
                      </div>)}
                      <details className="reply-details"><summary>{learning.replyToComment}</summary>
                        <form action={postLessonDiscussion} className="discussion-form">
                          <input type="hidden" name="lesson_id" value={l.id}/>
                          <input type="hidden" name="course_id" value={courseId}/>
                          <input type="hidden" name="parent_id" value={d.id}/>
                          <textarea name="body" rows={2} minLength={2} maxLength={3000} required placeholder={learning.replyPlaceholder}/>
                          <button className="auth-submit">{learning.postReply}</button>
                        </form>
                      </details>
                    </div>;
                  })}
                  {!roots.length && <p className="muted">{learning.noComments}</p>}
                  <form action={postLessonDiscussion} className="discussion-form">
                    <input type="hidden" name="lesson_id" value={l.id}/>
                    <input type="hidden" name="course_id" value={courseId}/>
                    <textarea name="body" rows={3} minLength={2} maxLength={3000} required placeholder={learning.questionPlaceholder}/>
                    <button className="auth-submit">{learning.postComment}</button>
                  </form>
                </section>
              </article>
            );
          })}
        </div>
      </section>
    </PortalLayout>
  );
}
