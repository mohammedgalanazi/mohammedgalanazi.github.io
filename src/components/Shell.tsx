import { useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { gsap, useGSAP } from '../lib/motion';
import { Airspace } from './theme/Airspace';
import { Footer } from './shell/Footer';
import { Header } from './shell/Header';
import { useRouteScroll, useSmoothScroll } from './shell/scroll';
import './shell.css';

export function Shell() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const shownPath = useRef(pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  useSmoothScroll();
  useRouteScroll(main);

  // The new page is already in place under a navy cover that lifts away. The cover is
  // hidden in CSS and ignores the pointer, so stopping the tween early only shows the page.
  useGSAP(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(cover.current,
        { visibility: 'visible', yPercent: 0 },
        { yPercent: -100, duration: 0.45, ease: 'power3.inOut', clearProps: 'all' });
    });
  }, { dependencies: [pathname], revertOnUpdate: true });

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <Airspace />
      <Header onMenu={setMenuOpen} />
      <main id="main" ref={main} tabIndex={-1} inert={menuOpen}><Outlet /></main>
      <div className="shell-foot" inert={menuOpen}><Footer /></div>
      <div ref={cover} className="page-cover" aria-hidden="true" />
    </>
  );
}
