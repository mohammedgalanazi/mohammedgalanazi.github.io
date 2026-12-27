import { projects } from '../../content/projects';
import type { Project } from '../../content/types';

const has = (p: Project, item: string) => p.tools.some((t) => t.items.includes(item));
const known = (items: string[]) => items.filter((item) => projects.some((p) => has(p, item)));

/** Names must match an entry in a project's `tools`. Anything else is dropped. */
const groups: [string, string[]][] = [
  ['Robotics', ['SO-101 arm', 'LeRobot', 'ManiSkill3', 'Feetech STS3215 servos', 'Teensy 4.1', 'Raspberry Pi 5 with AI HAT']],
  ['AI', ['PyTorch', 'TensorFlow', 'scikit-learn', 'Soft Actor-Critic', 'YOLOv8', 'Anomalib', 'OpenCV', 'NVIDIA Jetson Nano']],
  ['Flight systems', ['Pixhawk 2.4.8', 'ArduCopter', 'Mission Planner', 'MAVLink', 'FlySky FS-i6', 'DJI Tello']],
  ['Fabrication', ['3D printing', 'CadQuery']],
];

export const skillGroups = groups.map(([name, wanted]) => {
  const items = known(wanted);
  return { name, items, projects: projects.filter((p) => items.some((item) => has(p, item))) };
});

export const mainTech = known(['ArduCopter', 'PyTorch', 'Raspberry Pi 5 with AI HAT', 'LeRobot', 'YOLOv8', 'Python', 'MAVLink', 'TensorFlow', 'Teensy 4.1', 'OpenCV', '3D printing', 'NVIDIA Jetson Nano', 'ManiSkill3']);
