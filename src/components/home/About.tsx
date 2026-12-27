import { Link } from 'react-router';
import { projects } from '../../content/projects';
import { site } from '../../content/site';

const winner = projects.find((p) => p.award);

export function About() {
  const [first, ...rest] = site.about;
  return (
    <section id="about" className="about" data-wp aria-labelledby="about-title">
      <div className="wrap">
        <h2 className="h2" id="about-title">About</h2>
        <div className="about-grid">
          <div className="about-text">
            <p className="about-first">{first}</p>
            {rest.map((t) => <p className="lead" key={t}>{t}</p>)}
          </div>
          {winner && (
            <div className="about-award">
              <h3>Award</h3>
              <p className="work-award">{winner.award}</p>
              <Link className="text-link" to={`/projects/${winner.slug}`}>{winner.title}</Link>
            </div>
          )}
        </div>
        {site.links.map((l) => <a className="about-contact" key={l.href} href={l.href}>Find me on {l.label}</a>)}
      </div>
    </section>
  );
}
