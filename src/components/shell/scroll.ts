import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, useReducedMotion } from '../../lib/motion';

const HEADER = 72;
const STORE = 'scroll-positions';
const INPUTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

let lenis: Lenis | null = null;

export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

/** One Lenis instance, driven by the GSAP ticker. Touch keeps native scrolling. */
export function useSmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ autoRaf: false, lerp: 0.12, syncTouch: false });
    const tick = (time: number) => instance.raf(time * 1000);
    lenis = instance;
    instance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenis = null;
    };
  }, [reduced]);
}

function scrollToY(y: number, smooth: boolean) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, smooth ? { duration: 1.1, force: true } : { immediate: true, force: true });
  } else {
    window.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' });
  }
}

/** Lands on the start of the section, or a little above it when its heading would sit under the header. */
function anchorY(el: HTMLElement) {
  // A pinned section is position: fixed while active, so measure the spacer that holds its place.
  const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
  const top = box.getBoundingClientRect().top;
  const heading = el.querySelector('h1, h2, h3') ?? el;
  const gap = heading.getBoundingClientRect().top - top;
  return Math.max(0, Math.round(top + window.scrollY + Math.min(0, gap - HEADER - 24)));
}

/** The first page of every visit has the key "default", so the path tells those apart. */
const slot = (pathname: string, key: string) => `${pathname.replace(/\/$/, '')}#${key}`;

/** Only a reload or back/forward returns to an old position. A new visit starts at the top. */
function readStore(place: string): Record<string, number> {
  try {
    const store = JSON.parse(sessionStorage.getItem(STORE) ?? '{}');
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (entry?.type === 'navigate') delete store[place];
    return store;
  } catch {
    return {};
  }
}

/** Scroll position and focus for route changes, anchors and back/forward. */
export function useRouteScroll(main: RefObject<HTMLElement | null>) {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();
  const reduced = useReducedMotion();
  const saved = useRef<Record<string, number> | null>(null);
  const place = slot(pathname, key);
  const currentKey = useRef(place);
  const lastPath = useRef<string | null>(null);
  saved.current ??= readStore(place);

  useEffect(() => {
    ScrollTrigger.clearScrollMemory('manual');
    history.scrollRestoration = 'manual';
    const remember = () => { saved.current![currentKey.current] = Math.round(window.scrollY); };
    const persist = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(saved.current));
      } catch { /* storage can be blocked; back and forward still work in memory */ }
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', persist);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('pagehide', persist);
    };
  }, []);

  useLayoutEffect(() => {
    const first = lastPath.current === null;
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    currentKey.current = place;

    const el = main.current!;
    const restored = type === 'POP' ? saved.current![place] : undefined;
    const id = decodeURIComponent(hash.slice(1));
    const target = () => (id ? document.getElementById(id) : null);
    const goal = () => {
      if (restored !== undefined) return restored;
      const t = target();
      return t ? anchorY(t) : 0;
    };
    const needsScroll = !first || restored !== undefined || !!id;

    if (!first) {
      const t = restored === undefined ? target() : null;
      if (t) {
        if (!t.hasAttribute('tabindex')) t.tabIndex = -1;
        t.focus({ preventScroll: true });
      } else if (!samePage) {
        el.focus({ preventScroll: true });
      }
    }

    // Pinned sections add height, so ScrollTrigger measures before the target is read.
    ScrollTrigger.refresh();
    if (needsScroll) scrollToY(goal(), samePage && !reduced && restored === undefined);
    if (samePage) return;

    // Fonts, images and lazy parts can still move the page. Follow the target for a
    // moment, and let go as soon as the visitor scrolls.
    let height = el.offsetHeight;
    let holding = needsScroll;
    const settle = () => {
      ScrollTrigger.refresh();
      if (holding) scrollToY(goal(), false);
      height = el.offsetHeight;
    };
    const later = gsap.delayedCall(0.12, settle).pause();
    const observer = new ResizeObserver(() => {
      if (Math.abs(el.offsetHeight - height) > 1) later.restart(true);
    });
    observer.observe(el);
    const release = () => { holding = false; };
    const timer = window.setTimeout(release, 2500);
    INPUTS.forEach((name) => window.addEventListener(name, release, { passive: true }));
    let live = true;
    document.fonts.ready.then(() => { if (live) settle(); });
    return () => {
      live = false;
      window.clearTimeout(timer);
      later.kill();
      observer.disconnect();
      INPUTS.forEach((name) => window.removeEventListener(name, release));
    };
    // A location key is unique per navigation, so it stands for the path and hash too.
  }, [key, pathname]);
}
