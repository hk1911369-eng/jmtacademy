import Link from 'next/link';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { getPublicCopy } from '@/components/public-copy';

export async function PublicNavigation({ academyName, returnTo }: { academyName: string; returnTo: string }) {
  const copy = await getPublicCopy();
  return (
    <nav className="public-navigation" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label={academyName + ' home'}>
        <span className="logo">J</span>
        <span>{academyName.toUpperCase()}<small>LEARN · PRACTISE · ACHIEVE</small></span>
      </Link>
      <div className="navlinks public-desktop-links">
        <Link href="/courses">{copy.navCourses}</Link>
        <Link href="/about#approach">{copy.navApproach}</Link>
        <Link href="/about">{copy.navAbout}</Link>
        <Link href="/contact">{copy.navContact}</Link>
        <Link className="btn" href="/login">{copy.navLogin} ↗</Link>
        <LocaleSwitcher returnTo={returnTo} />
      </div>
      <details className="public-mobile-menu">
        <summary aria-label={copy.menu}><span aria-hidden="true">☰</span><span>{copy.menu}</span></summary>
        <div className="public-mobile-menu-panel">
          <Link href="/courses">{copy.menuCourses}</Link>
          <Link href="/about#approach">{copy.menuApproach}</Link>
          <Link href="/about">{copy.menuAbout}</Link>
          <Link href="/contact">{copy.menuContact}</Link>
          <Link href="/help">{copy.helpCentre}</Link>
          <Link className="btn" href="/login">{copy.navLogin}</Link>
          <Link className="public-mobile-enrol" href="/register">{copy.startEnrolment}</Link>
          <LocaleSwitcher returnTo={returnTo} />
        </div>
      </details>
    </nav>
  );
}
