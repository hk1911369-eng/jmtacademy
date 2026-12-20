import Link from 'next/link';
import { LocaleSwitcher } from '@/components/locale-switcher';

export function PublicNavigation({ academyName, returnTo }: { academyName: string; returnTo: string }) {
  return (
    <nav className="public-navigation" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label={academyName + ' home'}>
        <span className="logo">J</span>
        <span>{academyName.toUpperCase()}<small>LEARN · PRACTISE · ACHIEVE</small></span>
      </Link>
      <div className="navlinks public-desktop-links">
        <Link href="/courses">Courses</Link>
        <Link href="/about#approach">Our approach</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link className="btn" href="/login">Student login ↗</Link>
        <LocaleSwitcher returnTo={returnTo} />
      </div>
      <details className="public-mobile-menu">
        <summary aria-label="Open main menu"><span aria-hidden="true">☰</span><span>Menu</span></summary>
        <div className="public-mobile-menu-panel">
          <Link href="/courses">Explore courses</Link>
          <Link href="/about#approach">Our academic approach</Link>
          <Link href="/about">About JMT Academy</Link>
          <Link href="/contact">Contact and support</Link>
          <Link href="/help">Help centre</Link>
          <Link className="btn" href="/login">Student login</Link>
          <Link className="public-mobile-enrol" href="/register">Start enrolment</Link>
          <LocaleSwitcher returnTo={returnTo} />
        </div>
      </details>
    </nav>
  );
}
