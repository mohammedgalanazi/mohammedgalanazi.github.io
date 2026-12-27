export function Specs({ specs }: { specs: [string, string][] }) {
  return (
    <section className="wrap pp-sec pp-specs" data-wp>
      <h2 className="pp-h2">Specifications</h2>
      <dl>{specs.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  );
}
