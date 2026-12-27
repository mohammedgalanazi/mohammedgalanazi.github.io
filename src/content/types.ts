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
}
export interface Block { title: string; text: string }
export interface Table { caption: string; evidence?: string; columns: string[]; rows: string[][] }
export interface Challenge { problem: string; solution: string }
export interface ToolGroup { group: string; items: string[] }
export interface Link { label: string; href: string }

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
  metrics: Metric[];
  tables?: Table[];
  resultNote?: string;
  challenges: Challenge[];
  tools: ToolGroup[];
  gallery: Media[];
  links?: Link[];
  credit?: { text: string; link?: Link };
}
