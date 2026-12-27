import type { Table } from '../../content/types';

export function ResultTable({ table }: { table: Table }) {
  return (
    <div className="pp-table-scroll">
      <table className="pp-table num">
        <caption>{table.caption}{table.evidence && <span className="muted"> {table.evidence}</span>}</caption>
        <thead>
          <tr>{table.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map(([head, ...cells]) => (
            <tr key={head}>
              <th scope="row">{head}</th>
              {cells.map((c, n) => <td key={n}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
