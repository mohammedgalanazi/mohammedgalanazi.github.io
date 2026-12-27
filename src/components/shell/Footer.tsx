import { site } from '../../content/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__row">
        <p className="site-footer__name">{site.name}</p>
        {site.links.map((l) => (
          <a key={l.href} className="site-footer__link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
        <p className="site-footer__credits">Built with GSAP, Lenis and React Bits</p>
        {/* The drone lands here at the end of every page. */}
        <span className="landing" data-landing aria-hidden="true">H</span>
      </div>
    </footer>
  );
}
