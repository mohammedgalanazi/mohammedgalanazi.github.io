/** How a number was obtained. Always shown next to the number. */
export type Evidence = 'measured' | 'observed' | 'simulated' | 'calculated' | 'benchmark';

export interface Metric { value: number; decimals?: number; prefix?: string; suffix?: string; label: string; evidence: Evidence }
export interface Media {
  type: 'video' | 'image';
  /** Path under public/, without a leading slash. */
  src: string;
  /** Still frame, required for videos. */
  poster?: string;
  /** width / height */
  aspect: number;
  alt: string;
  caption?: string;
  /** Moves the pause button up when the video has text in its bottom right corner. */
  buttonTop?: boolean;
}
export interface Block { title: string; text: string }
export interface Table { caption: string; evidence?: string; columns: string[]; rows: string[][] }
export interface Challenge { problem: string; solution: string }
export interface ToolGroup { group: string; items: string[] }
export interface Link { label: string; href: string }

/** Box position and size are fractions of the photo. */
export interface Mark { label: string; box: [x: number, y: number, w: number, h: number]; at?: 'top' | 'bottom' | 'right' }
export interface Parts { title: string; text: string; media: Media; marks: Mark[] }

export interface Project {
  slug: string;
  title: string;
  /** Short name for navigation and the home page showcase. */
  short: string;
  /** One sentence under the title. */
  lead: string;
  context: string;
  field: 'Drones' | 'Robotics' | 'AI';
  award?: string;
  hero: Media;
  problem: string;
  built: Block[];
  /** How it works, in order. */
  steps?: Block[];
  /** Shown beside the steps. */
  stepsMedia?: Media;
  /** A photo with labelled boxes. */
  parts?: Parts;
  specs?: [string, string][];
  metrics: Metric[];
  tables?: Table[];
  resultNote?: string;
  challenges: Challenge[];
  tools: ToolGroup[];
  gallery: Media[];
  /** What I would do next. */
  next?: string[];
  links?: Link[];
  credit?: { text: string; link?: Link };
}
