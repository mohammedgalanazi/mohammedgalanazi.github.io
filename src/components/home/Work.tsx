import { useRef, useState, useSyncExternalStore, type CSSProperties, type FocusEvent } from 'react';
import { Link } from 'react-router';
import { projects } from '../../content/projects';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/motion';
import { Frame } from '../theme/Frame';
import { MediaView } from '../MediaView';

// The pinned layout also needs enough height for eight names and their details.
const PINNED = '(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)';
const subscribe = (cb: () => void) => {
  const m = matchMedia(PINNED);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const matches = () => matchMedia(PINNED).matches;

export function Work() {
  const pinned = useSyncExternalStore(subscribe, matches, () => false);
  return (
    <section id="work" className="work" data-wp aria-labelledby="work-title">
      {pinned ? <Showcase /> : <Stack />}
    </section>
  );
}

function Showcase() {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        pin: true,
        start: 'top top',
        end: () => `+=${innerHeight * 0.65 * projects.length}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => setCurrent(Math.min(projects.length - 1, Math.floor(self.progress * projects.length))),
      });
      return () => { trigger.current = null; };
    });
  }, { scope: root });

  // Keyboard focus moves the page to that project, so scroll and highlight stay in step.
  const onFocus = (index: number) => (e: FocusEvent<HTMLAnchorElement>) => {
    const st = trigger.current;
    if (!st || !e.currentTarget.matches(':focus-visible')) return;
    setCurrent(index);
    scrollTo({ top: st.start + ((index + 0.5) / projects.length) * (st.end - st.start), behavior: 'instant' });
  };

  return (
    <div className="show" ref={root}>
      <div className="wrap show-grid">
        <div className="show-text">
          <h2 className="show-title" id="work-title">Selected work</h2>
          <ul className="show-list" role="list">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`} className={`show-name ${i === current ? 'is-current' : ''}`} aria-describedby={`work-${p.slug}`} onFocus={onFocus(i)}>{p.short}</Link>
              </li>
            ))}
          </ul>
          <div className="show-details">
            {projects.map((p, i) => (
              <div key={p.slug} id={`work-${p.slug}`} className={`show-detail ${i === current ? 'is-current' : ''}`} aria-hidden={i !== current}>
                <p className="show-lead">{p.lead}</p>
                {p.award && <p className="work-award">{p.award}</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="show-stage">
          {projects.map((p, i) => (
            <div key={p.slug} className={`show-media ${i === current ? 'is-current' : ''}`} style={{ '--aspect': p.hero.aspect } as CSSProperties} inert={i !== current}>
              <Frame tag={p.field}><MediaView media={p.hero} active={i === current} load={Math.abs(i - current) <= 1} /></Frame>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stack() {
  return (
    <div className="wrap stack">
      <h2 className="h2" id="work-title">Selected work</h2>
      <ul className="stack-list" role="list">
        {projects.map((p) => (
          <li key={p.slug} className="stack-item">
            <div className="stack-media" style={{ '--aspect': p.hero.aspect } as CSSProperties}><Frame tag={p.field}><MediaView media={p.hero} /></Frame></div>
            <div>
              <h3 className="stack-name"><Link to={`/projects/${p.slug}`}>{p.short}</Link></h3>
              <p className="stack-lead">{p.lead}</p>
              {p.award && <p className="work-award">{p.award}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
