import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { gsap, ScrollTrigger, useReducedMotion } from '../../lib/motion';
import { Drone } from './Drone';
import { makeRoute, type Crossing, type Route } from './route';
import './airspace.css';

const DRONE = 220;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

interface Spot { x: number; y: number; size: number }
interface Plan { route: Route; width: number; height: number; size: number; takeoff?: Spot; landing?: Spot; last: number }

const spot = (selector: string): Spot | undefined => {
  const r = document.querySelector(selector)?.getBoundingClientRect();
  return r?.width ? { x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2, size: r.width } : undefined;
};

/** Reads the page: sections marked `data-wp` become waypoints in the empty space above them. */
function survey(): Plan {
  const width = document.documentElement.clientWidth;
  const main = document.querySelector('main')!.getBoundingClientRect();
  const height = Math.round(main.bottom + scrollY);
  const gutter = clamp(width * 0.04, 20, 64);
  const margin = Math.max(gutter, (width - 1320) / 2);
  const inset = margin > 96 ? margin - 48 : margin / 2;

  const crossings: Crossing[] = [];
  document.querySelectorAll<HTMLElement>('[data-wp]').forEach((el) => {
    const css = getComputedStyle(el);
    const pad = parseFloat(css.paddingTop), out = parseFloat(css.marginTop);
    const top = el.getBoundingClientRect().top + scrollY;
    const room = Math.max(pad, out);
    const y = out > pad ? top - out / 2 : top + pad / 2;
    const before = crossings.at(-1);
    if (before && y - before.y < 320) return;
    crossings.push({ y, half: clamp(room * 0.6, 50, 130) });
  });

  const takeoff = spot('[data-takeoff]');
  return {
    route: makeRoute(inset, width - inset, takeoff ? takeoff.y : 0, height, crossings),
    width, height, takeoff,
    landing: spot('[data-landing]'),
    size: clamp(margin * 1.2, 30, 68),
    last: document.documentElement.scrollHeight - innerHeight,
  };
}

/** The site's backdrop: a chart grid, a waypoint route and a drone that flies it as you scroll. */
export function Airspace() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const drone = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const torch = useRef<HTMLDivElement>(null);
  const plan = useRef<Plan | null>(null);
  const [drawn, setDrawn] = useState<Plan | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = survey();
        const old = plan.current;
        plan.current = next;
        if (!old || old.route.d !== next.route.d) setDrawn(next);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.querySelector('main')!);
    ScrollTrigger.addEventListener('refresh', measure);
    addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      ScrollTrigger.removeEventListener('refresh', measure);
      removeEventListener('resize', measure);
    };
  }, [pathname]);

  useEffect(() => {
    if (reduced) return;
    const el = drone.current!;
    let x = NaN, y = 0, size = 0, angle = 0, facing = 0, lastScroll = scrollY;

    const tick = (_: number, ms: number) => {
      const p = plan.current;
      if (!p) return;
      const s = scrollY, vh = innerHeight;
      let tx = p.route.xAt(s + vh * 0.6), ty = vh * 0.6, ts = p.size;

      const climb = p.takeoff ? ease(clamp(s / (vh * 0.6), 0, 1)) : 1;
      if (p.takeoff) { tx = mix(p.takeoff.x, tx, climb); ty = mix(p.takeoff.y - s, ty, climb); ts = mix(p.takeoff.size * 0.62, ts, climb); }
      const descent = p.landing && p.last > vh ? ease(clamp(1 - (p.last - s) / (vh * 0.3), 0, 1)) : 0;
      if (p.landing) { tx = mix(tx, p.landing.x, descent); ty = mix(ty, p.landing.y - s, descent); ts = mix(ts, p.landing.size * 0.9, descent); }

      const k = Number.isNaN(x) ? 1 : 1 - Math.exp(-Math.min(ms, 60) / 130);
      const before = Number.isNaN(x) ? tx : x;
      x = Number.isNaN(x) ? tx : mix(x, tx, k);
      y = mix(y, ty, k); size = mix(size, ts, k);

      // Nose down the page when flying down, up when going back, level at both ends.
      if (climb < 0.05) facing = 0;
      else if (Math.abs(s - lastScroll) > 2) facing = s > lastScroll ? 180 : 0;
      lastScroll = s;
      const bank = clamp((x - before) * 2.2, -38, 38);
      angle = mix(angle, facing + (facing ? -bank : bank), k);

      el.style.transform = `translate3d(${x - DRONE / 2}px, ${y - DRONE / 2}px, 0) rotate(${angle}deg) scale(${size / DRONE})`;
      el.style.visibility = 'visible';
      el.toggleAttribute('data-small', size < 110);
      el.toggleAttribute('data-landed', descent > 0.98);
      grid.current!.style.transform = `translate3d(0, ${-((s * 0.18) % 44)}px, 0)`;
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); };
  }, [reduced]);

  // The grid lights up around the pointer.
  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const t = torch.current!;
      const x = Math.round(e.clientX - 260), y = Math.round(e.clientY - 260);
      t.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      t.style.backgroundPosition = `${-x}px ${-y - ((scrollY * 0.18) % 44)}px`;
      t.style.opacity = '1';
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [reduced]);

  return (
    <>
      <div className="airspace" aria-hidden="true">
        <div ref={grid} className="airspace-grid" />
        <div ref={torch} className="airspace-torch" />
      </div>
      {drawn && (
        <svg className="route" width={drawn.width} height={drawn.height} aria-hidden="true">
          <path d={drawn.route.d} />
          {drawn.route.points.map((p, n) => (
            <g key={p.y}>
              <circle cx={p.x} cy={p.y} r="6" />
              <text x={p.x + 16} y={p.y - 9}>WP-{String(n + 1).padStart(2, '0')}</text>
            </g>
          ))}
        </svg>
      )}
      {!reduced && <div ref={drone} className="flyer" aria-hidden="true"><Drone /></div>}
    </>
  );
}
