import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import type { Project } from '../../content/types';
import SpotlightCard from '../reactbits/SpotlightCard';

export function NextProject({ project }: { project: Project }) {
  const { hero } = project;
  return (
    <nav className="wrap pp-next" aria-label="More projects">
      <SpotlightCard className={`pp-next-card${hero.aspect > 1.1 ? ' pp-next-wide' : ''}`} spotlightColor="#8fa9cf" intensity={0.16} spotlightSize={420} borderGlow={0.35} flare={false}
        style={{ '--spotlight-card-surface': 'var(--navy-900)', '--spotlight-card-shadow': 'none', '--spotlight-card-border': 'var(--line)' } as CSSProperties}>
        <Link to={`/projects/${project.slug}/`} className="pp-next-link">
          <span className="pp-next-text">
            <span className="pp-next-title">{project.short}</span>
            <span className="pp-next-cue">Next project</span>
          </span>
          <img src={`/${hero.poster ?? hero.src}`} alt="" loading="lazy" style={{ aspectRatio: hero.aspect, '--ar': hero.aspect } as CSSProperties} />
        </Link>
      </SpotlightCard>
      <Link to="/#work" className="pp-back">Back to all work</Link>
    </nav>
  );
}
