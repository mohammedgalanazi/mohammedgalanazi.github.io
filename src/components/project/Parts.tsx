import type { Parts as PartsData } from '../../content/types';
import { MediaView } from '../MediaView';

const pct = (n: number) => `${n * 100}%`;

/** A photo labelled the way a detector labels what it sees. */
export function Parts({ parts }: { parts: PartsData }) {
  return (
    <section className="wrap pp-sec pp-parts" data-wp>
      <div className="pp-parts-text">
        <h2 className="pp-h2">{parts.title}</h2>
        <p>{parts.text}</p>
      </div>
      <div className="pp-photo">
        <MediaView media={parts.media} />
        {parts.marks.map(({ label, box: [x, y, w, h], at = 'top' }) => (
          <div key={label} className="pp-mark" data-at={at} style={{ left: pct(x), top: pct(y), width: pct(w), height: pct(h) }}><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}
