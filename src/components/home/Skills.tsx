import { Link } from 'react-router';
import { skills } from '../../content/cv';
import { projects } from '../../content/projects';
import LogoLoop from '../reactbits/LogoLoop';

const strip = ['ArduCopter', 'PyTorch', 'Raspberry Pi 5', 'LeRobot', 'YOLO', 'FastAPI', 'MAVLink', 'TensorFlow', 'Teensy 4.1', 'OpenCV', 'PostgreSQL', 'NVIDIA Jetson Nano', 'ManiSkill3'].map((name) => ({ node: name }));

/** Hardware and software used in the projects that the CV list does not name, without duplicates and plain parts. */
const named = new Set(skills.flatMap((g) => g.items.map((s) => s.name.toLowerCase())));
const parts = new Set(['12 servos', '5-inch display', 'Laptop GPU', '3S LiPo', 'YOLOv8', 'YOLOv11', 'Raspberry Pi 5 with AI HAT', 'SO-101 leader and follower arms']);
const tools = new Map<string, string>();
for (const p of projects)
  for (const t of p.tools.flatMap((g) => g.items))
    if (!tools.has(t) && !parts.has(t) && !named.has(t.toLowerCase())) tools.set(t, p.slug);

const groups = [...skills, { group: 'Tools in the projects', items: [...tools].map(([name, slug]) => ({ name, slug })) }];
const title = (slug: string) => projects.find((p) => p.slug === slug)?.short;

export function Skills() {
  return (
    <section id="skills" className="skills" data-wp aria-labelledby="skills-title">
      <LogoLoop className="skills-strip" logos={strip} speed={45} logoHeight={34} gap={56} hoverSpeed={0} ariaLabel="Main technologies" />
      <div className="wrap">
        <h2 className="h2" id="skills-title">Skills</h2>
        <p className="skills-note">A blue outline opens a project that uses that skill.</p>
        <div className="skills-rows">
          {groups.map((g) => (
            <div className="skills-row" key={g.group}>
              <h3 className="h3">{g.group}</h3>
              <ul className="skills-items" role="list">
                {g.items.map((s) => (
                  <li key={s.name}>{s.slug ? <Link to={`/projects/${s.slug}/`} title={title(s.slug)}>{s.name}</Link> : <span>{s.name}</span>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
