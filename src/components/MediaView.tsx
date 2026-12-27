import { useEffect, useRef, useState } from 'react';
import type { Media } from '../content/types';
import { useReducedMotion } from '../lib/motion';
import './media.css';

type State = 'idle' | 'loading' | 'playing' | 'paused' | 'failed';
interface Props {
  media: Media;
  className?: string;
  /** Load straight away instead of when the reader gets close. */
  eager?: boolean;
  /** False keeps a video stopped even when it is on screen. */
  active?: boolean;
  /** False holds the download back, so hidden videos do not slow down the visible one. */
  load?: boolean;
}

export function MediaView(props: Props) {
  const { media, className = '', eager = false } = props;
  if (media.type === 'image')
    return <img className={`media ${className}`} src={`/${media.src}`} alt={media.alt} style={{ aspectRatio: media.aspect }} loading={eager ? 'eager' : 'lazy'} />;
  return <Video {...props} />;
}

/** A muted loop that starts loading about a screen before it is reached, and says so while it waits. */
function Video({ media, className = '', eager = false, active = true, load = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [near, setNear] = useState(eager);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<State>('idle');
  const [userPaused, setUserPaused] = useState(false);
  const tries = useRef(0);
  const wanted = visible && active && !reduced && !userPaused;
  const wantedNow = useRef(wanted);
  wantedNow.current = wanted;

  useEffect(() => {
    const el = ref.current!;
    const ahead = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); }, { rootMargin: '120% 0px' });
    const view = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    ahead.observe(el);
    view.observe(el);
    return () => { ahead.disconnect(); view.disconnect(); };
  }, []);

  const [loaded, setLoaded] = useState(false);
  useEffect(() => { if (near && load) setLoaded(true); }, [near, load]);

  const play = () => {
    const el = ref.current!;
    if (el.readyState < 3) setState('loading');
    // Refused, for example in Low Power Mode: leave the play button for the reader.
    el.play().catch((e: DOMException) => { if (e.name === 'NotAllowedError') setState('paused'); });
  };

  useEffect(() => {
    if (!loaded) return;
    if (wanted) play();
    else ref.current!.pause();
  }, [wanted, loaded]);

  // Browsers may stop videos in a background tab and not start them again.
  useEffect(() => {
    const back = () => { if (!document.hidden && wantedNow.current && ref.current?.paused) play(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);

  const onError = () => {
    if (!loaded) return;
    if (tries.current++ >= 3) { setState('failed'); return; }
    setState('loading');
    setTimeout(() => {
      if (!ref.current) return;
      ref.current.load();
      if (wantedNow.current) play();
    }, 1500 * tries.current);
  };

  const toggle = () => {
    const el = ref.current!;
    if (!el.paused && state !== 'failed') { setUserPaused(true); el.pause(); return; }
    if (state === 'failed') { tries.current = 0; el.load(); }
    setUserPaused(false);
    setLoaded(true);
    play();
  };

  const running = state === 'playing' || state === 'loading';
  return (
    <div className={`media media-video ${className}`} style={{ aspectRatio: media.aspect }} data-state={state} data-button-top={media.buttonTop || undefined}>
      <video ref={ref} src={loaded ? `/${media.src}` : undefined} poster={`/${media.poster}`} aria-label={media.alt} muted loop playsInline preload="auto"
        onPlaying={() => { tries.current = 0; setState('playing'); }}
        onWaiting={() => setState('loading')}
        onPause={() => setState('paused')}
        onError={onError} />
      {state === 'loading' && <span className="media-loading" role="status">Loading video</span>}
      {state === 'failed' && <span className="media-loading media-failed" role="status">Video did not load</span>}
      <button type="button" className="media-toggle" onClick={toggle} aria-label={running ? 'Pause video' : 'Play video'}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{running ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}</svg>
      </button>
    </div>
  );
}
