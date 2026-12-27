import CountUp from '../reactbits/CountUp';
import { useReducedMotion } from '../../lib/motion';
import type { Evidence, Metric } from '../../content/types';

const evidenceText: Record<Evidence, string> = {
  measured: 'Measured',
  observed: 'Observed',
  simulated: 'In simulation',
  calculated: 'Calculated',
  benchmark: 'On a benchmark dataset',
};

export function Metrics({ metrics }: { metrics: Metric[] }) {
  const reduced = useReducedMotion();
  return (
    <ul className="pp-metrics" role="list">
      {metrics.map((m) => {
        const final = m.value.toLocaleString('en-US', { minimumFractionDigits: m.decimals ?? 0, maximumFractionDigits: m.decimals ?? 0 });
        // "%" belongs to the figure; a word such as " fps" is set smaller beside it.
        const unit = m.suffix?.startsWith(' ') ? m.suffix.trim() : undefined;
        const suffix = unit ? undefined : m.suffix;
        return (
          <li key={m.label} className="pp-metric">
            <p className="pp-figure num">
              {/* The moving digits are for the eye only; assistive tech gets the final value. */}
              <span className="pp-sr">{`${m.prefix ?? ''}${final}${m.suffix ?? ''}`}</span>
              <span aria-hidden="true">
                {reduced ? `${m.prefix ?? ''}${final}${suffix ?? ''}` : (
                  <CountUp to={m.value} decimals={m.decimals} prefix={m.prefix} suffix={suffix} separator="," duration={1.4} />
                )}
                {unit && <span className="pp-unit">{unit}</span>}
              </span>
            </p>
            <p className="pp-evidence">{evidenceText[m.evidence]}</p>
            <p className="pp-metric-label">{m.label}</p>
          </li>
        );
      })}
    </ul>
  );
}
