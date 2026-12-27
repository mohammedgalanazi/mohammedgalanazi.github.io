const rotors = [[70, 70], [230, 70], [70, 230], [230, 230]];

/** Top-down quadcopter, the same drawing as on Mohammed's LinkedIn banner. */
export function Drone({ className = '' }: { className?: string }) {
  return (
    <svg className={`drone ${className}`} viewBox="0 0 300 300" fill="none" aria-hidden="true">
      <g stroke="#e6edf7" strokeWidth="9" strokeLinecap="round">
        {rotors.map(([x, y]) => <path key={`${x}${y}`} d={`M150 150L${x} ${y}`} />)}
      </g>
      {rotors.map(([x, y]) => (
        <g key={`r${x}${y}`}>
          <circle cx={x} cy={y} r="44" fill="#0a1322" fillOpacity="0.35" stroke="#e6edf7" strokeOpacity="0.55" strokeWidth="2.5" />
          <path className="drone-prop" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x - 38} ${y + 6}L${x + 38} ${y - 6}`} stroke="#e6edf7" strokeWidth="5" strokeLinecap="round" />
          <circle cx={x} cy={y} r="7" fill="#f5a524" />
        </g>
      ))}
      <rect x="118" y="112" width="64" height="76" rx="16" fill="#132238" stroke="#e6edf7" strokeWidth="4" />
      <circle cx="150" cy="134" r="8" fill="#38bdf8" />
    </svg>
  );
}
