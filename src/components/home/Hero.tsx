import { useRef } from 'react';
import { site } from '../../content/site';
import type { Media } from '../../content/types';
import { gsap, useGSAP, useReducedMotion } from '../../lib/motion';
import { MediaView } from '../MediaView';
import { Drone } from '../theme/Drone';
import { Frame } from '../theme/Frame';
import SplitText from '../reactbits/SplitText';

const reel: Media = {
  type: 'video',
  src: 'media/hero-reel.mp4',
  poster: 'media/hero-reel.jpg',
  aspect: 16 / 9,
  alt: 'Short clips of the drones and robots shown on this page',
};

/** Where the drone waits before it takes off. The flying drone is drawn by Airspace. */
function Radar() {
  const reduced = useReducedMotion();
  return (
    <div className="radar" aria-hidden="true">
      <svg className="radar-rings" viewBox="0 0 400 400">
        {[60, 105, 150, 198].map((r, n) => <circle key={r} cx="200" cy="200" r={r} strokeOpacity={0.42 - n * 0.09} strokeWidth="1.5" />)}
      </svg>
      <div className="radar-sweep" />
      {reduced && <Drone />}
      <div className="radar-pad" data-takeoff><Frame tag="UAV"><div style={{ aspectRatio: 1 }} /></Frame></div>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The reel is full width in CSS. It starts scaled down to the text column.
      const inset = () => text.current!.clientWidth / root.current!.clientWidth;
      gsap.fromTo(frame.current, { scale: inset, borderRadius: 8 }, {
        scale: 1, borderRadius: 0, ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'clamp(top bottom)', end: 'top 12%', scrub: true, invalidateOnRefresh: true },
      });
    });
  }, { scope: root });

  return (
    <section className="hero" ref={root}>
      <div className="wrap">
        <div ref={text} className="hero-grid">
          <div>
            <p className="hero-kicker">{site.fields}</p>
            <SplitText tag="h1" className="display hero-name" text={site.name} textAlign="left" trigger="load" delay={28} duration={0.9} from={{ opacity: 0, yPercent: 60 }} to={{ opacity: 1, yPercent: 0 }} />
            <p className="hero-tagline">{site.tagline}</p>
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-links">
              <a className="hero-work" href="#work">See the work</a>
              <a className="text-link" href={site.links[0].href}>{site.links[0].label}</a>
            </div>
          </div>
          <div className="hero-radar"><Radar /></div>
        </div>
      </div>
      <div className="hero-reel" ref={frame}><MediaView media={reel} eager /></div>
    </section>
  );
}
