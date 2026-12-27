import { useEffect, useRef, useState } from 'react';
import type { Media } from '../content/types';
import { useReducedMotion } from '../lib/motion';
import './media.css';

/** Image, or a muted looping video that loads and plays only while it is on screen. */
export function MediaView({ media, className = '', eager = false, active = true }: { media: Media; className?: string; eager?: boolean; active?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(eager);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setNear(true);
      if (e.isIntersecting && active && !reduced && !userPaused.current) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [active, reduced, near]);

  if (media.type === 'image')
    return <img className={`media ${className}`} src={`/${media.src}`} alt={media.alt} style={{ aspectRatio: media.aspect }} loading={eager ? 'eager' : 'lazy'} />;

  const toggle = () => {
    const el = ref.current!;
    if (el.paused) { userPaused.current = false; el.play().catch(() => {}); } else { userPaused.current = true; el.pause(); }
  };
  return (
    <div className={`media media-video ${className}`} style={{ aspectRatio: media.aspect }}>
      <video ref={ref} src={near ? `/${media.src}` : undefined} poster={`/${media.poster}`} aria-label={media.alt} muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="media-toggle" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}</svg>
      </button>
    </div>
  );
}
