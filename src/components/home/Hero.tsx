import { useRef } from 'react';
import { site } from '../../content/site';
import type { Media } from '../../content/types';
import { gsap, useGSAP } from '../../lib/motion';
import { MediaView } from '../MediaView';
import SplitText from '../reactbits/SplitText';

const reel: Media = {
  type: 'video',
  src: 'media/hero-reel.mp4',
  poster: 'media/hero-reel.jpg',
  aspect: 16 / 9,
  alt: 'Short clips of the drones and robots shown on this page',
};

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
        <div ref={text}>
          <SplitText tag="h1" className="display hero-name" text={site.name} textAlign="left" trigger="load" delay={28} duration={0.9} from={{ opacity: 0, yPercent: 60 }} to={{ opacity: 1, yPercent: 0 }} />
          <div className="hero-line">
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-links">
              <a className="hero-work" href="#work">See the work</a>
              <a className="text-link" href={site.links[0].href}>{site.links[0].label}</a>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-reel" ref={frame}><MediaView media={reel} eager /></div>
    </section>
  );
}
