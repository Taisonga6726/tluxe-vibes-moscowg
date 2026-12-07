import screen from '@/assets/brand-icons/screen.png.asset.json';
import tiles from '@/assets/brand-icons/tiles.png.asset.json';
import chart from '@/assets/brand-icons/chart.png.asset.json';
import documents from '@/assets/brand-icons/documents.png.asset.json';
import brain from '@/assets/brand-icons/brain.png.asset.json';
import bulb from '@/assets/brand-icons/bulb.png.asset.json';

const serviceIcons = [screen, tiles, chart, documents, brain, bulb];

export default function BrandServiceIcon({ number, className = '' }: { number: number | null; className?: string }) {
  const icon = serviceIcons[(number ?? 1) - 1] ?? screen;
  return <img src={icon.url} alt="" aria-hidden="true" width={48} height={48} className={`brand-service-icon h-12 w-12 shrink-0 object-contain ${className}`} />;
}