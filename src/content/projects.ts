import type { Project } from './types';

const v = (src: string, aspect: number, alt: string, caption?: string) =>
  ({ type: 'video' as const, src: `media/${src}.mp4`, poster: `media/${src}.jpg`, aspect, alt, caption });
const i = (src: string, aspect: number, alt: string, caption?: string) =>
  ({ type: 'image' as const, src: `media/${src}`, aspect, alt, caption });

export const projects: Project[] = [
  {
    slug: 'f450-test-bed',
    title: 'F450 drone and 4-DOF test bed',
    short: 'F450 test bed',
    lead: 'A Pixhawk quadcopter built from parts, with a 3D-printed stand that lets it move under power but not fly away.',
    context: 'KFUPM course project and competition entry, 2026. I led it and built it.',
    field: 'Drones',
    award: 'Second place, 4-DOF UAV Design-and-Control Competition, AE Expo 2026',
    hero: v('f450-stand', 9 / 16, 'F450 quadcopter spinning its propellers on top of a carbon-tube test stand in a lab'),
    problem: 'The first powered tests of a new drone are risky. One wrong motor direction or one poor gain can flip it at take-off. I wanted a way to run it with the propellers on, see how it behaves, and keep it attached to the table.',
    built: [
      { title: 'Quadcopter', text: 'F450 frame in a Quad X layout, with radio control, GPS, telemetry, a safety switch and failsafes.' },
      { title: 'Test stand', text: 'A table clamp, a 450 mm carbon tube and a printed joint. By design it allows full yaw, 30° of roll and pitch either way, and 32 cm of vertical travel.' },
      { title: 'Payload release', text: 'A small servo swings a printed hook through 68° to drop a pod.' },
      { title: 'Digital twin', text: 'A browser page that shows the drone’s attitude and the estimated load on each part of the stand, from live telemetry or replayed logs.' },
    ],
    metrics: [
      { value: 68296, label: 'telemetry messages read live by the twin at the Expo', evidence: 'measured' },
      { value: 2.5, decimals: 1, label: 'thrust-to-weight ratio for the 1.35 kg drone', evidence: 'calculated' },
      { value: 38, suffix: '%', label: 'of its limit reached by the most loaded stand part, worst case', evidence: 'calculated' },
    ],
    resultNote: 'Lift, yaw and roll were run on the stand with the propellers on. The motor test and the radio failsafe test passed on the bench.',
    challenges: [
      { problem: 'The motors twitched and stopped.', solution: 'The flight controller sent a 490 Hz signal, above the 432 Hz limit of the speed controllers. Setting it to 400 Hz and calibrating them fixed it.' },
      { problem: 'The battery voltage read zero.', solution: 'The voltage and current pin settings were wrong. Correcting them brought the reading back.' },
      { problem: 'One radio channel offered no switch functions.', solution: 'The firmware was too old. Upgrading ArduCopter from 3.6.12 to 4.7.2 added them.' },
    ],
    tools: [
      { group: 'Hardware', items: ['Pixhawk 2.4.8', 'A2217 950 KV motors', 'Skywalker 40A ESCs', '3S LiPo', 'FlySky FS-i6'] },
      { group: 'Flight software', items: ['ArduCopter', 'Mission Planner', 'MAVLink'] },
      { group: 'Design and code', items: ['CadQuery', '3D printing', 'Python', 'JavaScript'] },
    ],
    gallery: [v('f450-electronics', 9 / 16, 'Close-up of the flight controller, GPS and radio receiver on the F450 frame', 'Flight controller, GPS and receiver, powered on the stand.')],
  },
  {
    slug: 'sim-to-real-arm',
    title: 'Sim-to-real pick and place',
    short: 'Sim-to-real arm',
    lead: 'A low-cost robot arm that finds a cube and picks it up with a policy trained only in simulation.',
    context: 'KFUPM graduate course project in machine learning for robotics, 2026. I led it and built it.',
    field: 'Robotics',
    hero: v('arm-pick', 9 / 16, 'SO-101 robot arm lifting an orange cube from a sheet of paper and dropping it in a blue bin'),
    problem: 'Policies trained in simulation often fail on real robots. The gap is wider on cheap arms, whose joints sag and whose grippers are weak. I wanted a policy that survives that gap without any training on the real arm.',
    built: [
      { title: 'Three simulated tasks', text: 'Reach, Lift and Place, each driven by measured numbers instead of images.' },
      { title: 'One look at the cube', text: 'A colour detector finds the cube once, and a touch calibration turns its pixel into a position on the table.' },
      { title: 'Training that gets harder', text: 'Detector error, joint sag and table-height error are added gradually, so the policy learns to live with them.' },
      { title: 'Real-arm tools', text: 'A firm-hold rule for the gripper, aim correction, trial logging, and a dry-run mode with a simulated arm and camera.' },
    ],
    metrics: [
      { value: 80.2, decimals: 1, suffix: '%', label: 'Lift success with every imperfection switched on, mean of three seeds', evidence: 'simulated' },
      { value: 70, prefix: '~', suffix: '%', label: 'Lift success seen on the real arm', evidence: 'observed' },
      { value: 1024, label: 'arms trained in parallel, for about 10 minutes per task', evidence: 'simulated' },
    ],
    tables: [
      {
        caption: 'Success rate by task',
        columns: ['Task', 'Simulation', 'Real arm (observed)'],
        rows: [
          ['Reach', '90.6%', 'about 95%'],
          ['Lift', '80.2%', 'about 70%'],
          ['Lift with scripted drop', '18 of 20 dry runs', 'about 60%'],
          ['Place, fully learned', '71.5%', 'not run'],
        ],
      },
    ],
    resultNote: 'Reach, Lift and Place were each evaluated over 256 simulated episodes. The real-arm rates are what I saw in one day of testing, without a recorded trial count. Reaching, grasping and lifting are learned. The drop into the bin is scripted.',
    challenges: [
      { problem: 'Policies that worked from images were perfect in simulation and unreliable on the arm.', solution: 'I took the camera out of the control loop. The arm looks once, then works from measured positions.' },
      { problem: 'The motors stopped responding after a missed grasp.', solution: 'The likely cause was the 12 V supply cutting out, so I ran the arm at 45% speed.' },
      { problem: 'The cube slipped while being carried.', solution: 'I kept the jaws 3° tighter and limited the gripper torque to 20%.' },
    ],
    tools: [
      { group: 'Learning', items: ['PyTorch', 'Soft Actor-Critic', 'ManiSkill3', 'Weights & Biases'] },
      { group: 'Robot', items: ['SO-101 arm', 'Feetech STS3215 servos', 'LeRobot', 'OpenCV'] },
    ],
    gallery: [
      v('arm-sim', 1, 'Simulated robot arm placing an orange cube in a blue bin', 'Successful runs of the same task in simulation.'),
      v('arm-pick-2', 9 / 16, 'Second run of the real robot arm picking up the orange cube', 'Another run on the real arm.'),
      i('arm-steps.jpg', 1373 / 600, 'Four frames: cube placed, policy grasps, arm lifts the cube, cube dropped in the bin', 'One complete run, step by step.'),
    ],
    credit: { text: 'The training code extends Squint, an MIT-licensed project by Almuzairee and Christensen.', link: { label: 'Squint on GitHub', href: 'https://github.com/aalmuzairee/squint' } },
  },
  {
    slug: 'gesture-arm',
    title: 'Gesture-controlled arm and defect detection',
    short: 'Gesture-controlled arm',
    lead: 'A robot arm that follows hand gestures, after a study of three ways to spot defects in industrial parts.',
    context: 'KFUPM graduate course project in sensing and actuation, 2026. I led it and built it.',
    field: 'Robotics',
    hero: v('gesture', 9 / 16, 'Hand gestures in front of a laptop camera moving a black SO-101 robot arm'),
    problem: 'Some work leaves no hand free for a controller: gloved lab work, hygienic settings, assistive use. The first phase asked which vision model can be trusted to inspect parts. The second gave the arm touch-free control.',
    built: [
      { title: 'Eleven gestures, eleven actions', text: 'A gesture must hold for five confident frames in a row before the arm moves.' },
      { title: 'Leader and follower', text: 'Move one arm by hand and the second arm copies it.' },
      { title: 'Safety first', text: 'Several independent stop conditions, calibrated joint limits, a load-limited gripper, and a web dashboard with an emergency stop.' },
      { title: 'Defect detection study', text: 'Three methods and 15 trained models, compared on bottles, cables, metal nuts, screws and transistors.' },
    ],
    metrics: [
      { value: 0.98, decimals: 2, label: 'image AUROC for PatchCore, trained without one defective image', evidence: 'benchmark' },
      { value: 95, suffix: ' fps', label: 'PatchCore speed on an RTX 5080', evidence: 'measured' },
      { value: 15, prefix: '~', suffix: ' fps', label: 'gesture detection on a MacBook', evidence: 'measured' },
    ],
    tables: [
      {
        caption: 'Defect detection, mean of five part types',
        columns: ['Method', 'Image AUROC', 'False alarms at 95% recall', 'Speed'],
        rows: [
          ['PatchCore', '0.980', '10.4%', '95 fps'],
          ['YOLO12-seg', '0.853', '73.3%', '38 fps'],
          ['Classical OpenCV', '0.547', '98.9%', '25 fps (CPU)'],
        ],
      },
    ],
    resultNote: 'Tested on 60 good and 124 defective images from the MVTec AD dataset. Ten of the eleven gestures were confirmed live on the arm. I did not measure gesture accuracy on my own recordings. Rotating a part by 10 to 20° cut PatchCore to between 0.63 and 0.71.',
    challenges: [
      { problem: 'YOLO12-seg would not learn with its default optimizer.', solution: 'I switched to SGD and delayed early stopping.' },
      { problem: 'It still failed on transistors.', solution: 'I did not solve this one. The defects are missing parts, and there were only 20 defective training images.' },
      { problem: 'There was little time to train a gesture model.', solution: 'I used a pretrained detector and spent the time on the hardware.' },
    ],
    tools: [
      { group: 'Vision', items: ['PyTorch', 'Ultralytics YOLO', 'Anomalib', 'OpenCV'] },
      { group: 'Robot', items: ['SO-101 leader and follower arms', 'Raspberry Pi 5', 'LeRobot', 'Flask'] },
      { group: 'Data', items: ['MVTec AD', 'HaGRID'] },
    ],
    gallery: [
      v('teleop', 9 / 16, 'One robot arm moved by hand while a second arm copies it', 'Leader and follower.'),
      v('teleop-2', 9 / 16, 'Close-up of the leader arm being moved by hand', 'The leader arm, seen up close.'),
    ],
  },
  {
    slug: 'thermal-camera',
    title: 'AI thermal imaging camera',
    short: 'AI thermal camera',
    lead: 'A handheld camera for firefighters that finds people in the heat and warns of a possible backdraft.',
    context: 'Built in 2023. I designed the case, trained the model and made the device.',
    field: 'AI',
    hero: v('thermal', 16 / 9, 'Thermal camera screen showing heat colours with boxes around detected people'),
    problem: 'A thermal image shows heat, but a firefighter still has to read it under pressure. I wanted a device that reads it for them: where the people are, how hot the scene is, and whether something dangerous may be about to happen.',
    built: [
      { title: 'Person detection', text: 'My own model marks people in the thermal image. It also recognises animals and fire.' },
      { title: 'Hazard prediction', text: 'A second model predicts backdraft and flashover, and puts a warning on the screen.' },
      { title: 'Temperature reading', text: 'The screen shows the temperature at the centre of the view and the highest in the scene.' },
      { title: 'Printed case', text: 'A 173 × 135 × 80 mm case with a 5-inch screen, a power button and a USB-C port, drawn and 3D printed by me.' },
    ],
    metrics: [],
    challenges: [],
    tools: [{ group: 'Hardware', items: ['NVIDIA Jetson Nano', 'FLIR Lepton 3.5, 160 × 120', '5-inch display', '3D printing'] }],
    gallery: [v('thermal-print', 16 / 9, 'Grey camera case being printed on a 3D printer', 'Printing the case.'), i('thermal-case.jpg', 16 / 9, 'Finished grey 3D-printed thermal camera with a colour screen', 'The finished device.')],
  },
  {
    slug: 'drone-tracking',
    title: 'Autonomous drone tracking',
    short: 'Drone tracking',
    lead: 'A small drone that finds a person in its video and follows them.',
    context: 'Personal project, 2024. I trained the model and wrote the tracking.',
    field: 'Drones',
    hero: v('tracking', 4 / 3, 'Drone video with boxes around people and a line from the frame centre to the tracked person'),
    problem: 'A DJI Tello is too small to carry a computer that can run a modern detector. The thinking has to happen somewhere else, fast enough for the drone to keep up with a moving person.',
    built: [
      { title: 'Custom detector', text: 'A YOLOv8 model I trained myself finds people in each frame.' },
      { title: 'Laptop as the brain', text: 'The model runs on the laptop’s GPU, and commands go back to the drone over Wi-Fi.' },
      { title: 'My own tracking', text: 'The code measures how far the person is from the centre of the frame, drawn as the green line in the video, and uses it to follow them.' },
    ],
    metrics: [],
    challenges: [],
    tools: [{ group: 'Built with', items: ['DJI Tello', 'YOLOv8', 'Python', 'OpenCV', 'Laptop GPU'] }],
    gallery: [],
  },
  {
    slug: 'robot-dog',
    title: 'Robot dog',
    short: 'Robot dog',
    lead: 'A 12-servo, 3D-printed robot dog that I built, adapted and drive by remote control.',
    context: 'Personal project, started in 2025. Printed, assembled, wired and programmed by me.',
    field: 'Robotics',
    hero: v('robot-dog', 1, 'Black 3D-printed robot dog moving on a carpet'),
    problem: 'Legged robots are hard to learn from a book. I wanted one on my floor, built with the servos I had, so I could work on how it stands and moves.',
    built: [
      { title: 'Adapted for my servos', text: 'I modified the parts so that my own servos fit.' },
      { title: 'Added a camera', text: 'I added a camera with a Raspberry Pi 5 and its AI HAT.' },
      { title: 'Remote control', text: 'A Teensy 4.1 runs the legs, and a RadioLink T8S sends the commands.' },
    ],
    metrics: [],
    challenges: [],
    tools: [{ group: 'Hardware', items: ['Teensy 4.1', 'RadioLink T8S', 'Raspberry Pi 5 with AI HAT', '12 servos', '3D printing'] }],
    gallery: [],
    credit: { text: 'Based on the open-source 3D Printed Robot Dog by aaedmusa.', link: { label: 'Original design on GitHub', href: 'https://github.com/aaedmusa/3D-Printed-Robot-Dog' } },
  },
  {
    slug: 'engine-life',
    title: 'Predicting aircraft engine life',
    short: 'Engine life prediction',
    lead: 'A model that estimates how many flights an engine has left, and a rule for when to take it off the wing.',
    context: 'KFUPM graduate course project in reliability analytics, 2026. I led it and built it.',
    field: 'AI',
    hero: i('engine-dashboard.jpg', 1.6, 'Dashboard showing the predicted remaining life of a fleet of engines'),
    problem: 'Predict too late and an engine may fail in service. Predict too early and useful life is thrown away. A good answer needs an accurate estimate near the end of life, and a sensible margin on top.',
    built: [
      { title: 'Three models', text: 'An LSTM neural network, compared with a random forest and linear regression.' },
      { title: 'A maintenance rule', text: 'Remove an engine when its predicted life falls to the planning lead time plus a safety margin.' },
      { title: 'A dashboard', text: 'A fleet overview, an engine explorer, a policy simulator and a live monitoring simulation.' },
    ],
    metrics: [
      { value: 2, decimals: 1, suffix: ' cycles', label: 'average LSTM error in the last 25 cycles, against 3.6 for the random forest', evidence: 'benchmark' },
      { value: 13.86, decimals: 2, label: 'overall LSTM error (RMSE, cycles)', evidence: 'benchmark' },
      { value: 0, label: 'late or missed alarms on 100 test engines, with the safety margin', evidence: 'benchmark' },
    ],
    tables: [
      {
        caption: 'Results on the 100 official test engines',
        columns: ['Measure', 'LSTM', 'Random forest', 'Linear regression'],
        rows: [
          ['Overall error, RMSE (cycles)', '13.86', '13.58', '16.13'],
          ['Average error, last 25 cycles', '2.0', '3.6', '10.0'],
          ['Safety margin needed (cycles)', '12.4', '18.3', '33.0'],
          ['Life given up per removal (cycles)', '9.9', '14.0', '18.1'],
        ],
      },
    ],
    resultNote: 'The data is NASA’s simulated C-MAPSS set (FD001), not a real fleet. Overall, the LSTM and the random forest are effectively tied. The LSTM wins close to failure. Only 26 to 30 engines triggered an alarm, so the zero is a small sample.',
    challenges: [
      { problem: 'The first LSTM did not converge.', solution: 'Scaling the target fixed it and cut validation error from about 23 to 13.8.' },
      { problem: 'The model needed more history.', solution: 'Extending the window from 20 to 40 cycles cut validation error from 15.3 to 12.2.' },
      { problem: 'A check gave numbers that did not match.', solution: 'It exposed a rounding problem in the random forest features. I fixed it and rechecked every quoted number.' },
    ],
    tools: [
      { group: 'Analysis', items: ['Python', 'TensorFlow', 'scikit-learn', 'pandas'] },
      { group: 'Dashboard', items: ['Streamlit', 'Plotly'] },
      { group: 'Data', items: ['NASA C-MAPSS FD001'] },
    ],
    gallery: [
      i('engine-pred.png', 1480 / 464, 'Scatter plot of predicted against true remaining life', 'Predicted against true remaining life.'),
      i('engine-margin.png', 1284 / 384, 'Chart of the trade-off between safety margin and life given up', 'A wider safety margin costs more engine life.'),
    ],
  },
];

export const bySlug = (slug?: string) => projects.find((p) => p.slug === slug);
