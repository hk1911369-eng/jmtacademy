import Link from 'next/link';
import type { ReactNode } from 'react';
import { signOut } from '@/app/actions/auth';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { PortalIcon, type PortalIconName } from '@/components/portal-icon';
import { getPublicCopy } from '@/components/public-copy';

export type PortalRole = 'student' | 'teacher' | 'staff' | 'admin';

type NavItem = { key: string; label: string; href: string; icon: PortalIconName };
type NavGroup = { label: string; items: NavItem[] };

const navigation: Record<PortalRole, NavGroup[]> = {
  student: [
    { label: 'MY LEARNING', items: [
      { key: 'overview', label: 'My dashboard', href: '/student', icon: 'home' },
      { key: 'learning', label: 'Learning room', href: '/student#courses', icon: 'book-open' },
      { key: 'labs', label: 'Virtual labs', href: '/labs', icon: 'flask' },
      { key: 'offline', label: 'Offline learning', href: '/offline', icon: 'book-open' },
      { key: 'tools', label: 'Academic toolkit', href: '/tools', icon: 'calculator' },
      { key: 'exam-war-room', label: 'Exam War Room', href: '/student/exam-war-room', icon: 'target' },
      { key: 'exam-predictor', label: 'Exam Question Predictor', href: '/intelligence/predictor', icon: 'target' },
      { key: 'ai-teacher', label: 'JMT AI Teacher', href: '/intelligence/teacher', icon: 'book-open' },
      { key: 'courses', label: 'Explore courses', href: '/courses', icon: 'book' },
      { key: 'announcements', label: 'Announcements', href: '/student#announcements', icon: 'bell' },
      { key: 'feedback', label: 'Teacher feedback', href: '/student#feedback', icon: 'pencil' },
      { key: 'academic', label: 'Classes & exams', href: '/academic', icon: 'calendar' },
      { key: 'notifications', label: 'Notifications inbox', href: '/academic#notifications', icon: 'users' },
    ]},
    { label: 'MY ACCOUNT', items: [
      { key: 'profile', label: 'My profile', href: '/student#profile', icon: 'user' },
      { key: 'payments', label: 'Fees & payments', href: '/student#payments', icon: 'wallet' },
      { key: 'help', label: 'Help centre', href: '/help', icon: 'help' },
    ]},
  ],
  teacher: [
    { label: 'TEACHING', items: [
      { key: 'overview', label: 'Workspace overview', href: '/teacher', icon: 'home' },
      { key: 'classes', label: 'Assigned courses', href: '/teacher#assigned-courses', icon: 'book-open' },
      { key: 'chapters', label: 'Chapter manager', href: '/teacher#chapter-manager', icon: 'book' },
      { key: 'lessons', label: 'Lesson studio', href: '/teacher#lesson-creator', icon: 'pencil' },
      { key: 'library', label: 'Lesson library', href: '/teacher#lesson-library', icon: 'chart' },
      { key: 'academic', label: 'Classes & exams', href: '/academic', icon: 'calendar' },
      { key: 'notifications', label: 'Notifications inbox', href: '/academic#notifications', icon: 'users' },
      { key: 'learning-insights', label: 'Learning insights', href: '/teacher/learning', icon: 'chart' },
      { key: 'students', label: 'Students & attendance', href: '/students/manage', icon: 'graduation-cap' },
    ]},
  ],
  staff: [
    { label: 'ACADEMIC OPERATIONS', items: [
      { key: 'overview', label: 'Staff workspace', href: '/teacher', icon: 'home' },
      { key: 'classes', label: 'Assigned courses', href: '/teacher#assigned-courses', icon: 'book-open' },
      { key: 'chapters', label: 'Chapter manager', href: '/teacher#chapter-manager', icon: 'book' },
      { key: 'lessons', label: 'Lesson studio', href: '/teacher#lesson-creator', icon: 'pencil' },
      { key: 'library', label: 'Lesson library', href: '/teacher#lesson-library', icon: 'chart' },
      { key: 'academic', label: 'Classes & exams', href: '/academic', icon: 'calendar' },
      { key: 'notifications', label: 'Notifications inbox', href: '/academic#notifications', icon: 'users' },
      { key: 'learning-insights', label: 'Learning insights', href: '/teacher/learning', icon: 'chart' },
      { key: 'students', label: 'Students & attendance', href: '/students/manage', icon: 'graduation-cap' },
    ]},
  ],
  admin: [
    { label: 'MANAGEMENT', items: [
      { key: 'overview', label: 'Admin overview', href: '/admin', icon: 'home' },
      { key: 'students', label: 'Student records', href: '/students/manage', icon: 'graduation-cap' },
      { key: 'payments', label: 'Payment reviews', href: '/admin#payment-reviews', icon: 'wallet' },
      { key: 'finance', label: 'Finance & accounts', href: '/admin/finance', icon: 'chart' },
      { key: 'settings', label: 'Payment settings', href: '/admin#payment-settings', icon: 'settings' },
      { key: 'academy-settings', label: 'Academy profile & location', href: '/admin/settings', icon: 'map-pin' },
      { key: 'teachers', label: 'Teacher assignments', href: '/admin#teacher-assignments', icon: 'users' },
      { key: 'announcements', label: 'Announcements', href: '/admin#announcements', icon: 'bell' },
      { key: 'courses', label: 'Course studio', href: '/admin/courses', icon: 'book' },
      { key: 'learning-graph', label: 'Subjects & concept graph', href: '/admin/learning', icon: 'chart' },
      { key: 'learning-insights', label: 'Learning analytics', href: '/teacher/learning', icon: 'chart' },
    ]},
  ],
};


const portalLabels = {
  en: {
    role: { student: 'Student workspace', teacher: 'Teacher workspace', staff: 'Staff workspace', admin: 'Administration' },
    group: { student: ['MY LEARNING','MY ACCOUNT'], teacher: ['TEACHING'], staff: ['ACADEMIC OPERATIONS'], admin: ['MANAGEMENT'] },
    nav: { overview: 'My dashboard', learning: 'Learning room', labs: 'Virtual labs', offline: 'Offline learning', tools: 'Academic toolkit', 'exam-war-room': 'Exam War Room', 'exam-predictor': 'Exam Question Predictor', 'ai-teacher': 'JMT AI Teacher', courses: 'Explore courses', announcements: 'Announcements', feedback: 'Teacher feedback', academic: 'Classes & exams', notifications: 'Notifications inbox', profile: 'My profile', payments: 'Fees & payments', help: 'Help centre', classes: 'Assigned courses', chapters: 'Chapter manager', lessons: 'Lesson studio', library: 'Lesson library', 'learning-insights': 'Learning insights', students: 'Students & attendance', finance: 'Finance & accounts', settings: 'Payment settings', 'academy-settings': 'Academy profile & location', teachers: 'Teacher assignments', 'learning-graph': 'Subjects & concept graph' },
    public: 'Visit public website', tagline: '{labels.tagline}', workspace: 'YOUR WORKSPACE', menu: 'Menu', signOut: 'Sign out', quick: ['Home','Courses','Learn','Fees','Profile']
  },
  bn: {
    role: { student: 'শিক্ষার্থী কর্মক্ষেত্র', teacher: 'শিক্ষক কর্মক্ষেত্র', staff: 'একাডেমিক কর্মক্ষেত্র', admin: 'প্রশাসন' },
    group: { student: ['আমার পড়াশোনা','আমার অ্যাকাউন্ট'], teacher: ['শিক্ষাদান'], staff: ['একাডেমিক কার্যক্রম'], admin: ['ব্যবস্থাপনা'] },
    nav: { overview: 'আমার ড্যাশবোর্ড', learning: 'শেখার কক্ষ', labs: 'ভার্চুয়াল ল্যাব', offline: 'অফলাইন শেখা', tools: 'শিক্ষার টুলকিট', 'exam-war-room': 'পরীক্ষার প্রস্তুতি', 'exam-predictor': 'পরীক্ষার প্রশ্ন পূর্বাভাস', 'ai-teacher': 'জেএমটি এআই শিক্ষক', courses: 'কোর্স দেখুন', announcements: 'ঘোষণা', feedback: 'শিক্ষকের মতামত', academic: 'ক্লাস ও পরীক্ষা', notifications: 'নোটিফিকেশন', profile: 'আমার প্রোফাইল', payments: 'ফি ও পেমেন্ট', help: 'সহায়তা কেন্দ্র', classes: 'নির্ধারিত কোর্স', chapters: 'অধ্যায় ব্যবস্থাপনা', lessons: 'পাঠ তৈরি', library: 'পাঠের লাইব্রেরি', 'learning-insights': 'শেখার অগ্রগতি', students: 'শিক্ষার্থী ও উপস্থিতি', finance: 'অর্থ ও হিসাব', settings: 'পেমেন্ট সেটিংস', 'academy-settings': 'একাডেমির তথ্য ও অবস্থান', teachers: 'শিক্ষক বরাদ্দ', 'learning-graph': 'বিষয় ও ধারণার মানচিত্র' },
    public: 'ওয়েবসাইট দেখুন', tagline: 'সুশৃঙ্খল শিক্ষা। স্পষ্ট অগ্রগতি।', workspace: 'আপনার কর্মক্ষেত্র', menu: 'মেনু', signOut: 'সাইন আউট', quick: ['হোম','কোর্স','শিখুন','ফি','প্রোফাইল']
  },
} as const;

export async function PortalLayout({
  role,
  active,
  title,
  returnTo,
  children,
}: {
  role: PortalRole;
  active: string;
  title: string;
  returnTo: string;
  children: ReactNode;
}) {
  const { locale } = await getPublicCopy();
  const labels = portalLabels[locale];
  const groups = navigation[role].map((group, index) => ({ ...group, label: labels.group[role][index], items: group.items.map(item => ({ ...item, label: labels.nav[item.key as keyof typeof labels.nav] ?? item.label })) }));
  return (
    <main className={`portal-shell portal-layout portal-role-${role}`}>
      <aside className="portal-sidebar">
        <Link className="portal-brand" href="/" aria-label={locale === "bn" ? "জেএমটি একাডেমির মূল পৃষ্ঠা" : "JMT Academy home"}>
          <span className="portal-brand-symbol"><PortalIcon name="book-open" size={22}/></span>
          <span className="portal-brand-copy">JMT Academy<small>ONLINE & OFFLINE LEARNING</small></span>
        </Link>
        <div className="portal-role-label">{labels.role[role]}</div>
        <nav className="portal-navigation" aria-label={locale === "bn" ? "কর্মক্ষেত্রের নেভিগেশন" : "Workspace navigation"}>
          {groups.map((group) => (
            <div className="portal-nav-group" key={group.label}>
              <span className="portal-nav-heading">{group.label}</span>
              {group.items.map((item) => (
                <Link
                  className={`portal-nav-link${active === item.key ? ' is-active' : ''}`}
                  href={item.href}
                  key={item.key}
                  aria-current={active === item.key ? 'page' : undefined}
                >
                  <span className="portal-nav-icon"><PortalIcon name={item.icon} size={16}/></span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="portal-sidebar-footer">
          <Link href="/"><PortalIcon name="arrow-left" size={15}/> {labels.public}</Link>
          <span>{labels.tagline}</span>
        </div>
      </aside>
      <div className="portal-workspace">
        <header className="portal-header portal-topbar">
          <div className="portal-topbar-title">
            <span>{labels.workspace}</span>
            <strong>{locale === 'bn' ? labels.role[role] : title}</strong>
          </div>
          {role !== 'student' && <details className="portal-mobile-drawer">
            <summary><PortalIcon name="menu" size={17}/> {labels.menu}</summary>
            <div className="portal-mobile-drawer-panel">
              {groups.flatMap(group => group.items).map(item => (
                <Link className={active === item.key ? 'is-active' : ''} href={item.href} key={item.key}>
                  <PortalIcon name={item.icon} size={17}/><span>{item.label}</span>
                </Link>
              ))}
            </div>
          </details>}
          <div className="portal-topbar-actions">
            <LocaleSwitcher returnTo={returnTo} />
            <form action={signOut}><button className="quiet-button" type="submit" >{labels.signOut}</button></form>
          </div>
        </header>
        {children}
      </div>
      {role === 'student' && <nav className="student-bottom-nav" aria-label={locale === "bn" ? "শিক্ষার্থীর দ্রুত নেভিগেশন" : "Student quick navigation"}>
        {[
          {key:'overview',label:labels.quick[0],href:'/student',icon:'home' as const},
          {key:'courses',label:labels.quick[1],href:'/courses',icon:'book-open' as const},
          {key:'learning',label:labels.quick[2],href:'/student#courses',icon:'graduation-cap' as const},
          {key:'payments',label:labels.quick[3],href:'/student#payments',icon:'wallet' as const},
          {key:'profile',label:labels.quick[4],href:'/student#profile',icon:'user' as const},
        ].map(item => <Link key={item.key} href={item.href} className={active===item.key?'is-active':''} aria-current={active===item.key?'page':undefined}>
          <PortalIcon name={item.icon} size={19}/><span>{item.label}</span>
        </Link>)}
      </nav>}
    </main>
  );
}
