import { certificates, education, honors, jobs, type Entry } from '../../content/cv';

function Entries({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div>
      <h3 className="h3">{title}</h3>
      <ul role="list">
        {items.map((e) => <li key={e.title}><p>{e.title}</p><p>{e.detail}</p></li>)}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="exp" data-wp aria-labelledby="exp-title">
      <div className="wrap">
        <h2 className="h2" id="exp-title">Experience</h2>
        <ol className="exp-jobs" role="list">
          {jobs.map((j) => (
            <li className="exp-job" key={j.role}>
              <p className="exp-dates">{j.dates}</p>
              <div>
                <h3 className="h3">{j.role}</h3>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="exp-more">
          <Entries title="Education" items={education} />
          <Entries title="Certificates" items={certificates} />
          <Entries title="Honours" items={honors} />
        </div>
      </div>
    </section>
  );
}
