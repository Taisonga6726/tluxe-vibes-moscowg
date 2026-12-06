import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import silkAsset from '@/assets/catalog-silk.png.asset.json';
import '@/styles/catalog.css';

export default function BrandPortfolioHeader({ title, label, icon, children }: { title: string; label: string; icon?: ReactNode; children?: ReactNode }) {
  return (
    <header className="brand-portfolio-header relative overflow-hidden border-b border-primary/30">
      <img src={silkAsset.url} alt="" className="brand-portfolio-silk absolute inset-0 h-full w-full object-cover" />
      <div className="brand-portfolio-shade absolute inset-0" />
      <div className="container relative mx-auto max-w-5xl px-4 py-8 sm:py-10">
        <Link to="/catalog" className="mb-7 inline-flex items-center gap-2 font-body text-sm text-foreground/80 transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Назад в каталог услуг
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {icon}
          <div className="min-w-0">
            <p className="catalog-brand-label mb-3 font-body text-xs leading-relaxed sm:text-sm">{label}</p>
            <h1 className="catalog-heading break-words font-display text-3xl leading-tight md:text-5xl">{title}</h1>
          </div>
        </div>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}