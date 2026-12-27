import { useRef } from 'react';
import { qarnas } from '../content/site';
import { gsap, useGSAP } from '../lib/motion';
import { QarnasSystem } from './QarnasSystem';
import './qarnas.css';

export function Qarnas() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({
      motion: '(prefers-reduced-motion: no-preference)',
      wide: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
    }, (ctx) => {
      const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      const section = root.current;

      // The aircraft crosses for as long as any of the section is on screen.
      gsap.fromTo('.qarnas__aircraft',
        { xPercent: wide ? 34 : 30, yPercent: 10, scale: 0.86 },
        { xPercent: wide ? -20 : -26, yPercent: -6, scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: wide ? true : 0.4 } });

      // The name pulls into focus. The aircraft never does.
      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 55%', end: 'top -35%', scrub: wide ? true : 0.4 } })
        .from('.qarnas__arabic', { filter: `blur(${wide ? 36 : 18}px)`, autoAlpha: 0, scale: 1.08, ease: 'power1.out', duration: 1 })
        .from('.qarnas__copy', { y: 36, autoAlpha: 0, ease: 'power1.out', duration: 0.45 }, 0.55);
    });
  }, { scope: root });

  return (
    <section id="qarnas" aria-labelledby="qarnas-title">
      <div ref={root} className="qarnas">
      <div className="qarnas__stage">
        <div className="qarnas__glow" aria-hidden="true" />
        <div className="wrap qarnas__words">
          <p className="qarnas__arabic" lang="ar" dir="rtl">{qarnas.arabic}</p>
          <div className="qarnas__copy">
            <h2 id="qarnas-title" className="h2">{qarnas.name}</h2>
            <p className="lead">{qarnas.text}</p>
            <p className="qarnas__status">{qarnas.status}</p>
          </div>
        </div>
        <img className="qarnas__aircraft" src="/media/qarnas-aircraft.webp" width={1256} height={388} alt="" decoding="async" />
      </div>
      </div>
      <QarnasSystem />
    </section>
  );
}
