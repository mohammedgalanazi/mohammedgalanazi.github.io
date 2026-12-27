import { Link } from 'react-router';
import { useTitle } from '../components/project/useTitle';
import { projects } from '../content/projects';
import './project.css';

export function NotFound() {
  useTitle('Page not found');
  return (
    <div className="wrap pp-missing">
      <div>
        <h1 className="pp-title">This page does not exist</h1>
        <p className="lead">The address may have changed. The projects are all here.</p>
        <Link to="/" className="pp-back">Back to the home page</Link>
      </div>
      <ul role="list">
        {projects.map((p) => <li key={p.slug}><Link to={`/projects/${p.slug}/`}>{p.short}</Link></li>)}
      </ul>
    </div>
  );
}
