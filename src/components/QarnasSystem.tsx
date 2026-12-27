import { useEffect, useRef, useState } from 'react';
import { qarnas } from '../content/site';
import { useReducedMotion } from '../lib/motion';

const STEP = 1900;
const { subsystems } = qarnas;
const pct = (n: number) => `${n * 100}%`;

/** The subsystems of Qarnas. Detection brackets point each one out on the picture, which stays blurred. */
export function QarnasSystem() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [touring, setTouring] = useState(false);

  // One tour through the list when it comes into view. The reader's first move ends it.
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTouring(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => {
      const next = (current + 1) % subsystems.length;
      setCurrent(next);
      if (next === 0) setTouring(false);
    }, STEP);
    return () => clearTimeout(timer);
  }, [touring, current]);

  const pick = (n: number) => { setTouring(false); setCurrent(n); };
  const { name, box } = subsystems[current];
  const [x, y, w, h] = box ?? [0, 0, 1, 1];

  return (
    <div className="wrap qsys" data-wp>
      <h3 className="h2">{qarnas.systemTitle}</h3>
      <p className="lead qsys__mission">{qarnas.mission}</p>
      <div ref={root}>
        <div className="qsys__view" aria-hidden="true">
          <img src="/media/qarnas-aircraft.webp" width={1256} height={388} alt="" loading="lazy" decoding="async" />
          <div className="qsys__box" data-ground={!box || undefined} style={{ left: pct(x), top: pct(y), width: pct(w), height: pct(h) }}>
            <span className="brackets" />
            <span className="qsys__tag">{box ? name : `${name}, on the ground`}</span>
          </div>
        </div>
        <ul className="qsys__list" role="list">
          {subsystems.map((s, n) => (
            <li key={s.name} data-current={n === current || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick(n); }}>
              <button type="button" aria-pressed={n === current} onClick={() => pick(n)} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) pick(n); }}>{s.name}</button>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="qsys__credit">{qarnas.credit}</p>
    </div>
  );
}
