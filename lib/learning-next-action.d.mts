export type NextLearningAction = {
  kind: 'revision' | 'assignment' | 'exam' | 'continue' | 'recommendation' | 'goal' | 'explore';
  title: string;
  description: string;
  href: string;
  actionLabel: string;
};

export type ContinueLesson = { lessonId: string; lessonTitle: string; courseId: string; courseTitle: string; positionSeconds: number; durationSeconds: number | null };

export function selectNextLearningAction(input?: {
  revisionTasks?: Array<{ id?: string; title: string; scheduled_for: string; priority?: number; course_id: string }>;
  upcomingExams?: Array<{ id?: string; title: string; starts_at: string }>;
  upcomingAssignments?: Array<{ id?: string; title: string; due_at: string }>;
  recommendations?: Array<{ lessonId: string; lessonTitle: string; courseId: string; conceptTitle: string; masteryScore: number | null; rootCauseFor: string | null }>;
  continueLesson?: ContinueLesson | null;
  courseNames?: ReadonlyMap<string, string>;
  now?: Date | string | number;
}): NextLearningAction;

export type RevisionQueueTask = {
  id: string;
  title: string;
  scheduled_for: string;
  priority: number;
  course_id: string;
  concept_id?: string | null;
};

export function buildRevisionTaskQueue(input?: {
  overdueTasks?: RevisionQueueTask[];
  upcomingTasks?: RevisionQueueTask[];
  now?: Date | string | number;
  limit?: number;
}): RevisionQueueTask[];
