import type { ToolGroup } from '../../content/types';

export function Tools({ groups }: { groups: ToolGroup[] }) {
  if (groups.length === 1)
    return (
      <div className="pp-tools-one">
        <h2 className="pp-h2">{groups[0].group}</h2>
        <ul role="list">{groups[0].items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    );
  return (
    <div className="pp-tools">
      <h2 className="pp-h2">Tools</h2>
      <div className="pp-tool-groups">
        {groups.map((g) => (
          <div key={g.group}>
            <h3 className="pp-tool-name">{g.group}</h3>
            <ul role="list">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
