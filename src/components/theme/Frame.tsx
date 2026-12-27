import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Detection brackets that lock on to whatever is inside, with a label like the ones a detector draws. */
export function Frame({ tag, children }: { tag: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLocked(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="frame" data-locked={locked || undefined}>
      {children}
      <span className="frame-corners" aria-hidden="true" />
      <span className="frame-tag">{tag}</span>
    </div>
  );
}
