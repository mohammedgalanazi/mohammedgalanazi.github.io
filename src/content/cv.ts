export interface Skill { name: string; slug?: string }
export interface Job { role: string; dates: string; points: string[] }
export interface Entry { title: string; detail: string }

/** Every skill on the CV. `slug` links a skill to a project that shows it. */
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: 'Drones and robotics',
    items: [
      { name: 'Unmanned aircraft systems (UAS)', slug: 'f450-test-bed' },
      { name: 'UAV systems', slug: 'f450-test-bed' },
      { name: 'Drone technology', slug: 'drone-tracking' },
      { name: 'Flight systems and autonomy', slug: 'f450-test-bed' },
      { name: 'Robotics', slug: 'sim-to-real-arm' },
      { name: 'Embedded systems', slug: 'robot-dog' },
      { name: 'Systems engineering' },
      { name: 'Digital twins', slug: 'f450-test-bed' },
      { name: 'Rapid prototyping', slug: 'thermal-camera' },
      { name: '3D printing', slug: 'robot-dog' },
      { name: 'PCB design' },
    ],
  },
  {
    group: 'AI and computer vision',
    items: [
      { name: 'Computer vision', slug: 'gesture-arm' },
      { name: 'Deep learning', slug: 'engine-life' },
      { name: 'Reinforcement learning', slug: 'sim-to-real-arm' },
      { name: 'Object detection', slug: 'drone-tracking' },
      { name: 'Image segmentation', slug: 'disaster-ai' },
      { name: 'YOLO', slug: 'disaster-ai' },
      { name: 'OpenCV', slug: 'gesture-arm' },
      { name: 'ONNX', slug: 'disaster-ai' },
      { name: 'Thermal imaging', slug: 'thermal-camera' },
      { name: 'Remote sensing', slug: 'disaster-ai' },
      { name: 'Synthetic aperture radar (SAR)' },
    ],
  },
  {
    group: 'Software and data',
    items: [
      { name: 'Python', slug: 'engine-life' },
      { name: 'FastAPI', slug: 'disaster-ai' },
      { name: 'PostgreSQL', slug: 'disaster-ai' },
      { name: 'Docker', slug: 'disaster-ai' },
      { name: 'MLflow' },
      { name: 'Git' },
    ],
  },
  {
    group: 'Innovation and product',
    items: [
      'Innovation management', 'Product development', 'Product management', 'Program management', 'Research and development',
      'Technology scouting', 'Patent management and IP', 'Executive presentations', 'Technical training',
    ].map((name) => ({ name })),
  },
  { group: 'Languages', items: [{ name: 'Arabic, native' }, { name: 'English, professional' }] },
];

/** Employers are left out on purpose. */
export const jobs: Job[] = [
  {
    role: 'Product Development Specialist',
    dates: 'June 2025 to now',
    points: [
      'Selected from more than 1,000 applicants for an innovation fellowship.',
      'Built a computer vision pipeline with two models, change detection and classification, that processes SAR satellite images in production for a Saudi space-tech startup.',
      'Lead the embedded battery management software for a copper flow battery, taking it from TRL 3/4 to TRL 6/7.',
      'Founded and lead a robotics and UAV initiative, with its own curriculum and workshops.',
      'Led a one-week technical bootcamp and scouted startups.',
    ],
  },
  {
    role: 'Innovation Program Lead',
    dates: 'March 2024 to now',
    points: [
      'Lead innovation and IP strategy across 13 departments and more than 10,000 employees.',
      'Evaluated more than 50 proposals and present quarterly reviews to executives.',
      'Surveyed more than 1,000 users to find out what they need.',
    ],
  },
  {
    role: 'AI Innovation Specialist',
    dates: 'March 2022 to March 2024',
    points: ['Developed predictive fire analytics from computer vision and thermal data.'],
  },
  {
    role: 'Fire Protection and Safety Specialist',
    dates: 'August 2020 to March 2022',
    points: ['NFPA-certified. Carried out risk assessments and trained more than 6,000 people.', 'First in class.'],
  },
];

export const education: Entry[] = [
  { title: "Master's in Unmanned Aircraft Systems", detail: 'KFUPM, 2026 to 2027 (expected)' },
  { title: 'Bachelor of Data Science (AI)', detail: 'Prince Musaid bin Abdulrahman University, formerly Saudi Electronic University, 2022 to 2026' },
  { title: 'Professional Certificate in Technology Entrepreneurship', detail: 'Stanford, 2025 to 2026' },
];

export const certificates: Entry[] = [
  { title: 'Computer Vision for Developers', detail: 'SDAIA, 2026' },
  { title: 'Product Management (XPROD110)', detail: 'Stanford, 2025 to 2026' },
  { title: 'Idea-to-Market (XITM400)', detail: 'Stanford, 2025 to 2026' },
  { title: 'Drones with AI', detail: 'Tuwaiq Academy, 2024' },
  { title: 'Fundamental Drones Training', detail: 'Tuwaiq Academy, 2024' },
  { title: 'Fire Protection and Safety', detail: 'NFPA standard' },
];

export const honors: Entry[] = [
  { title: 'Second place, 4-DOF UAV Design-and-Control Competition', detail: 'AE Expo 2026' },
  { title: 'Certificate of Recognition, SAR satellite innovation', detail: '2025' },
  { title: 'Earth Observation Analytics', detail: '2025' },
  { title: 'World Civil Defense Day', detail: '2024' },
  { title: 'Innovation Program', detail: '2023' },
  { title: 'Top Graduate, Firefighter Line Specific Training', detail: '2021' },
];
