import { Fragment } from 'react';
import { Link } from 'react-router';
import LogoLoop from '../reactbits/LogoLoop';
import { mainTech, skillGroups } from './skills';

const strip = mainTech.map((name) => ({ node: name }));

export function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <LogoLoop className="skills-strip" logos={strip} speed={45} logoHeight={34} gap={56} hoverSpeed={0} ariaLabel="Main technologies" />
      <div className="wrap">
        <h2 className="h2" id="skills-title">Skills</h2>
        <div className="skills-rows">
          {skillGroups.map((g) => (
            <div className="skills-row" key={g.name}>
              <h3 className="h3">{g.name}</h3>
              <p className="skills-items">{g.items.map((item, i) => <Fragment key={item}>{i > 0 && ' '}<span>{item}{i < g.items.length - 1 && ','}</span></Fragment>)}</p>
              <ul className="skills-links" role="list" aria-label={`Projects that show ${g.name}`}>
                {g.projects.map((p) => <li key={p.slug}><Link className="text-link" to={`/projects/${p.slug}`}>{p.short}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
