import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { site } from '../../content/site';
import { gsap, useGSAP } from '../../lib/motion';
import { pauseScroll, resumeScroll } from './scroll';

const sections = [
  { label: 'Work', to: '/#work' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Experience', to: '/#experience' },
  { label: 'About', to: '/#about' },
];

export function Header({ onMenu }: { onMenu: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const { key } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - last) < 6) return;
      else setHidden(y > last);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    onMenu(open);
    if (!open) return;
    pauseScroll();
    const wide = matchMedia('(min-width: 700px)');
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    wide.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      resumeScroll();
      wide.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onMenu]);

  useGSAP(() => {
    if (!open) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(panel.current, { opacity: 0, duration: 0.2, ease: 'none' });
      gsap.from('li', { y: 28, duration: 0.5, stagger: 0.04, ease: 'power3.out' });
    });
  }, { dependencies: [open], scope: panel, revertOnUpdate: true });

  const external = site.links.map((l) => (
    <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
  ));
  const internal = (close?: () => void) => sections.map((s) => (
    <li key={s.to}><Link to={s.to} onClick={close}>{s.label}</Link></li>
  ));

  return (
    <>
      <header className="site-header" data-hidden={(hidden && !open) || undefined} data-solid={(solid && !open) || undefined}>
        <div className="wrap site-header__row">
          <Link to="/" className="site-header__name" onClick={() => setOpen(false)}>{site.name}</Link>
          <nav className="site-header__links" aria-label="Main">
            <ul>{internal()}{external}</ul>
          </nav>
          <button ref={button} type="button" className="site-header__menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <nav ref={panel} id="site-menu" className="site-menu" aria-label="Menu" hidden={!open}>
        <ul>{internal(() => setOpen(false))}{external}</ul>
      </nav>
    </>
  );
}
