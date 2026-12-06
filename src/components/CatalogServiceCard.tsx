import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, PanelsTopLeft, LayoutGrid, SlidersHorizontal, Files, AppWindow, Workflow, Images } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatFromPrice, formatServiceNumber, serviceBlocks } from '@/lib/catalog';
import type { Tables } from '@/integrations/supabase/types';

const icons = [PanelsTopLeft, LayoutGrid, SlidersHorizontal, Files, AppWindow, Workflow];

export default function CatalogServiceCard({ service }: { service: Tables<'services'> }) {
  const reducedMotion = useReducedMotion();
  const Icon = icons[(service.number ?? 1) - 1] ?? PanelsTopLeft;
  const blocks = serviceBlocks(service);
  return (
    <motion.article className="catalog-service group relative flex min-w-0 flex-col rounded-lg p-6 md:p-7"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
      <div className="flex items-start justify-between gap-3">
        <span className="catalog-number font-display text-xl">{formatServiceNumber(service.number)}</span>
        <span className="catalog-price whitespace-nowrap font-display text-xl">{formatFromPrice(service.price)}</span>
      </div>
      <div className="catalog-service-icon mt-6 flex h-14 w-14 items-center justify-center rounded-full" aria-hidden="true">
        <Icon className="h-6 w-6" strokeWidth={1.4} />
      </div>
      <Link to={`/service/${service.id}`} className="mt-5 block focus-visible:outline-primary">
        <h2 className="font-display text-2xl leading-snug text-foreground transition-colors group-hover:text-primary">{service.name}</h2>
      </Link>
      <p className="catalog-description mt-4 font-body text-sm leading-7">{service.description}</p>
      {blocks.length > 0 && <dl className="mt-5 space-y-4 border-t border-primary/20 pt-5">
        {blocks.map(block => <div key={block.heading}>
          <dt className="mb-1 font-body text-xs text-primary">{block.heading}</dt>
          <dd className="catalog-description whitespace-pre-line font-body text-sm leading-relaxed">{block.body}</dd>
        </div>)}
      </dl>}
      <div className="mt-auto pt-7">
        <div className="catalog-button-frame relative rounded-md p-px">
          <Button asChild className="catalog-work-button relative z-10 h-11 w-full justify-between gap-2 px-4 font-body">
            <Link to={`/service/${service.id}/examples`}><span className="flex items-center gap-2"><Images className="h-4 w-4" />Примеры работ</span><ArrowUpRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}