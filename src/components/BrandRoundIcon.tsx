import { BarChart3, Bot, Brush, Clapperboard, FileText, Music, ClipboardCheck, Code2, FileSignature, LineChart, Mail, MessagesSquare, PackageCheck, Palette, PenLine, Rocket, Send, Target, Users, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import type { HomeIcon } from '@/lib/home';

const glyph = (path: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{path}</svg>
);

const ICONS: Record<HomeIcon, ReactNode> = {
  users: <Users aria-hidden="true" />,
  target: <Target aria-hidden="true" />,
  code: <Code2 aria-hidden="true" />,
  check: <ClipboardCheck aria-hidden="true" />,
  rocket: <Rocket aria-hidden="true" />,
  chart: <LineChart aria-hidden="true" />,
  pen: <PenLine aria-hidden="true" />,
  palette: <Palette aria-hidden="true" />,
  chat: <MessagesSquare aria-hidden="true" />,
  contract: <FileSignature aria-hidden="true" />,
  wrench: <Wrench aria-hidden="true" />,
  handover: <PackageCheck aria-hidden="true" />,
  telegram: <Send aria-hidden="true" />,
  mail: <Mail aria-hidden="true" />,
  design: <Brush aria-hidden="true" />,
  documents: <FileText aria-hidden="true" />,
  automation: <Bot aria-hidden="true" />,
  analysis: <BarChart3 aria-hidden="true" />,
  music: <Music aria-hidden="true" />,
  video: <Clapperboard aria-hidden="true" />,
  vk: glyph(<path d="M6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z" />),
  max: glyph(<path fillRule="evenodd" d="M12 3a9 9 0 0 1 0 18 8.9 8.9 0 0 1-4.3-1.1L3.6 21l1-4.2A9 9 0 0 1 12 3Zm0 4.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Z" />),
};

/** The owner's satin brand icons (CDN pointers named brand-icon-<sign>.png); signs without one fall back to the drawn sign. */
const pointers = import.meta.glob<{ url: string }>('@/assets/icons/brand-icon-*.png.asset.json', { eager: true, import: 'default' });
const IMAGES: Partial<Record<HomeIcon, string>> = Object.fromEntries(
  Object.entries(pointers).map(([path, p]) => [path.match(/brand-icon-(.+)\.png\.asset\.json$/)![1], p.url]),
);

/** Brand icon: a dark turquoise sphere in a gold rim with a gold sign, as on the owner's brand board. */
const BrandRoundIcon = ({ name, size = 'md' }: { name: HomeIcon; size?: 'md' | 'lg' }) => (
  <span className="brand-round-icon" data-size={size} aria-hidden="true">
    {IMAGES[name] ? <img src={IMAGES[name]} alt="" loading="lazy" decoding="async" /> : ICONS[name]}
    <span className="brand-icon-sparks">{[0, 1, 2].map(i => <span key={i} className="home-spark" />)}</span>
  </span>
);

export default BrandRoundIcon;
