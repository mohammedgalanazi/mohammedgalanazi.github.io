import { useRef, type CSSProperties } from 'react';
import { useParams } from 'react-router';
import { MediaView } from '../components/MediaView';
import { Figure, GalleryRow, GalleryStrips, GalleryWall, isStrip } from '../components/project/Gallery';
import { Metrics } from '../components/project/Metrics';
import { NextProject } from '../components/project/NextProject';
import { Parts } from '../components/project/Parts';
import { ResultTable } from '../components/project/ResultTable';
import { Specs } from '../components/project/Specs';
import { Tools } from '../components/project/Tools';
import { Frame } from '../components/theme/Frame';
import { useTitle } from '../components/project/useTitle';
import { bySlug, projects } from '../content/projects';
import { site } from '../content/site';
import type { Project } from '../content/types';
import { gsap, useGSAP } from '../lib/motion';
import { NotFound } from './NotFound';
import './project.css';

export function ProjectPage() {
  const project = bySlug(useParams().slug);
  // Keyed, so every animation and video starts clean when the slug changes.
  return project ? <ProjectArticle key={project.slug} project={project} /> : <NotFound />;
}

/** Portrait and square media sit beside the text, 4:3 shares the row with it, wider media takes the full width. */
const heroShape = (aspect: number) => (aspect < 1.1 ? 'beside' : aspect < 1.45 ? 'shared' : 'wide');

function ProjectArticle({ project: p }: { project: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const hasResults = p.metrics.length > 0 || !!p.tables?.length || !!p.resultNote;
  const sparse = !hasResults && p.challenges.length === 0;
  // Two tall pictures at most stand beside the tools; the rest of the gallery continues below at full width.
  const pictures = p.gallery.filter((m) => !isStrip(m));
  const row = pictures.filter((m) => m.aspect < 1.2).slice(0, 2);
  const wall = pictures.filter((m) => !row.includes(m));
  const strips = p.gallery.filter(isStrip);

  useTitle(`${p.title} | ${site.name}`);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.pp-hero-media', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' });
      // Each rule is drawn as its row arrives.
      gsap.utils.toArray<HTMLElement>('.pp-ruled').forEach((el) => {
        gsap.from(el, { '--rule': 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <article className={`pp${sparse ? ' pp-sparse' : ''}`}>
        <header className={`wrap pp-hero pp-hero-${heroShape(p.hero.aspect)}`} style={{ '--ar': p.hero.aspect } as CSSProperties}>
          <h1 className={`pp-title${p.title.length <= 10 ? ' pp-title-short' : ''}`}>{p.title}</h1>
          <p className="lead pp-lead">{p.lead}</p>
          <div className="pp-facts">
            <p>{p.context}</p>
            {p.award && <p className="pp-award">{p.award}</p>}
            {p.links && <ul role="list" className="pp-links">{p.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
          </div>
          <div className="pp-hero-media"><Frame tag={p.short}><MediaView media={p.hero} eager /></Frame></div>
        </header>

        <section className="wrap pp-sec pp-problem">
          <h2 className="pp-h2">The problem</h2>
          <p>{p.problem}</p>
        </section>

        <section className="wrap pp-sec" data-wp>
          <h2 className="pp-h2">What I built</h2>
          <div className={sparse ? 'pp-built-rows' : 'pp-built-grid'}>
            {p.built.map((b) => (
              <div key={b.title} className="pp-ruled">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {p.steps && (
          <section className="wrap pp-sec" data-wp>
            <h2 className="pp-h2">How it works</h2>
            <div className={p.stepsMedia && 'pp-steps-media'}>
              <ol className="pp-steps" role="list">
                {p.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
              </ol>
              {p.stepsMedia && <Figure media={p.stepsMedia} />}
            </div>
          </section>
        )}

        {p.parts && <Parts parts={p.parts} />}

        {hasResults && (
          <section className="pp-sec pp-results" data-wp>
            <div className="wrap">
              <h2 className="pp-h2">Results</h2>
              {p.metrics.length > 0 && <Metrics metrics={p.metrics} />}
              {(p.tables?.length || p.resultNote) && (
                <div className={`pp-evidence-row${p.tables?.length ? '' : ' pp-note-only'}`}>
                  {!!p.tables?.length && <div className="pp-tables">{p.tables.map((t) => <ResultTable key={t.caption} table={t} />)}</div>}
                  {p.resultNote && <p className="pp-note">{p.resultNote}</p>}
                </div>
              )}
            </div>
          </section>
        )}

        {p.challenges.length > 0 && (
          <section className="wrap pp-sec pp-challenges" data-wp>
            <h2 className="pp-h2">What went wrong</h2>
            <div>
              {p.challenges.map((c) => (
                <div key={c.problem} className="pp-ruled pp-challenge">
                  <h3>{c.problem}</h3>
                  <p>{c.solution}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {p.specs && <Specs specs={p.specs} />}

        <div data-wp className={`wrap pp-sec${row.length ? ' pp-tools-gallery' : ''}`}>
          {p.tools.length > 0 && <section><Tools groups={p.tools} /></section>}
          {row.length > 0 && <section aria-label="Gallery"><GalleryRow items={row} /></section>}
        </div>
        {wall.length > 0 && <section className="wrap" aria-label="Gallery, continued"><GalleryWall items={wall} /></section>}
        {strips.length > 0 && <section className="wrap pp-strip-sec" aria-label={row.length ? 'Gallery, continued' : 'Gallery'}><GalleryStrips items={strips} /></section>}

        {p.next && (
          <section className="wrap pp-sec pp-future" data-wp>
            <h2 className="pp-h2">What comes next</h2>
            <ul role="list">{p.next.map((n) => <li key={n}>{n}</li>)}</ul>
          </section>
        )}

        {p.credit && (
          <section className="wrap pp-sec pp-credit">
            <h2 className="pp-h2">Credit</h2>
            <div>
              <p>{p.credit.text}</p>
              {p.credit.link && <a href={p.credit.link.href}>{p.credit.link.label}</a>}
            </div>
          </section>
        )}
      </article>
      <NextProject project={next} />
    </div>
  );
}
