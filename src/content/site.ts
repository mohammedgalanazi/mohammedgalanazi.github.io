import type { Link } from './types';

export const site = {
  name: 'Mohammed Alanazi',
  fields: 'Unmanned systems, robotics and computer vision',
  tagline: 'Autonomous systems that see, fly and decide.',
  intro: 'I build drones, robots and the AI that runs them.',
  about: [
    "I am a product development specialist and a master's student in unmanned aircraft systems at KFUPM.",
    'I like projects that end with hardware moving: a drone on a stand, an arm picking up a cube, a camera that sees heat.',
  ],
  links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammedg-alanazi' }] as Link[],
};

/** Where a subsystem sits on the blurred picture, as fractions of it. Left out for parts that stay on the ground. */
export interface Subsystem { name: string; text: string; box?: [x: number, y: number, w: number, h: number] }

export const qarnas = {
  arabic: 'قرناس',
  name: 'Qarnas',
  status: 'Coming soon',
  text: "My master's project: a complete unmanned system, from the aircraft to the AI on board.",
  systemTitle: 'The full system',
  mission: 'Qarnas is being built to patrol long perimeters by itself. It takes off straight up, cruises on its wing, spots a person or a vehicle, circles or hovers to look closer, then goes back to its route.',
  subsystems: [
    { name: 'Airframe', text: 'A 3D-printed fixed wing that takes off like a drone and cruises like a plane.', box: [0.02, 0.08, 0.965, 0.86] },
    { name: 'Propulsion', text: 'Four motors lift it straight up. A fifth pushes it forward in cruise.', box: [0.325, 0.68, 0.13, 0.26] },
    { name: 'Flight control', text: 'An autopilot handles the hover, the cruise and the change between them.', box: [0.27, 0.38, 0.13, 0.28] },
    { name: 'Onboard AI', text: 'A computer inside the aircraft will look for people and vehicles, and change the mission to investigate.', box: [0.175, 0.5, 0.11, 0.29] },
    { name: 'Cameras and gimbal', text: 'A thermal and a daylight camera share a custom three-axis gimbal under the belly.', box: [0.28, 0.67, 0.08, 0.21] },
    { name: 'Navigation', text: 'Satellite positioning outdoors, and a downward sensor that holds position where there is no GPS.', box: [0.33, 0.33, 0.13, 0.26] },
    { name: 'Radio links', text: 'One link for control and a separate one for live video.', box: [0.38, 0.28, 0.19, 0.24] },
    { name: 'Take-off stand', text: 'It stays on the ground, so the aircraft carries no landing gear.' },
    { name: 'Digital twin', text: 'A 3D model that keeps track of weight and balance as parts change.' },
  ] as Subsystem[],
  credit: 'The airframe builds on the TerraHawk kit by Nomadium Robotics.',
};
