/** One place where the route crosses the page: its height and half of the vertical room it has. */
export interface Crossing { y: number; half: number }
export interface Route { d: string; points: { x: number; y: number }[]; xAt: (y: number) => number }

/** A route that runs down the side margins and crosses to the other side at every section break. */
export function makeRoute(left: number, right: number, start: number, end: number, crossings: Crossing[]): Route {
  const side = (n: number) => (n % 2 ? left : right);
  let d = `M${right} ${start}`;
  crossings.forEach((c, n) => {
    d += `L${side(n)} ${c.y - c.half}C${side(n)} ${c.y} ${side(n + 1)} ${c.y} ${side(n + 1)} ${c.y + c.half}`;
  });
  d += `L${side(crossings.length)} ${end}`;

  const xAt = (y: number) => {
    let n = 0;
    while (n < crossings.length && y > crossings[n].y + crossings[n].half) n++;
    const c = crossings[n];
    if (!c || y < c.y - c.half) return side(n);
    // Same Bezier as the drawn curve: find t for this height, then read x.
    const v = (y - c.y) / c.half;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const t = (lo + hi) / 2;
      if (t ** 3 - (1 - t) ** 3 < v) lo = t; else hi = t;
    }
    return side(n) + (side(n + 1) - side(n)) * lo * lo * (3 - 2 * lo);
  };
  return { d, points: crossings.map((c) => ({ x: (left + right) / 2, y: c.y })), xAt };
}
