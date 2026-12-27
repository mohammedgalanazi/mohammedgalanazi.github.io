import type { CSSProperties } from 'react';
import type { Media } from '../../content/types';
import { MediaView } from '../MediaView';

/** Strips and charts need the full width; everything else shares a row of equal height. */
export const isStrip = (m: Media) => m.aspect > 1.9;

function Figure({ media, strip }: { media: Media; strip?: boolean }) {
  return (
    <figure className="pp-figure-media" style={{ '--ar': media.aspect } as CSSProperties}>
      {strip ? (
        <div className="pp-strip-scroll"><MediaView media={media} /></div>
      ) : <MediaView media={media} />}
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}

export function GalleryRow({ items }: { items: Media[] }) {
  const sum = items.reduce((s, m) => s + m.aspect, 0);
  const pair = items.length > 1 && items.every((m) => m.aspect < 1);
  return (
    <div className={`pp-row${pair ? ' pp-row-pair' : ''}`} style={{ '--sum': sum, '--gaps': items.length - 1 } as CSSProperties}>
      {items.map((m) => <Figure key={m.src} media={m} />)}
    </div>
  );
}

export function GalleryStrips({ items }: { items: Media[] }) {
  return <div className="pp-strips">{items.map((m) => <Figure key={m.src} media={m} strip />)}</div>;
}
