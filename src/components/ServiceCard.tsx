import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Images } from 'lucide-react';
import { RainbowButton } from '@/components/ui/rainbow-borders-button';
import { formatFromPrice, formatServiceNumber, serviceBlocks } from '@/lib/catalog';
import type { Tables } from '@/integrations/supabase/types';

type Service = Tables<'services'>;

const ServiceCard = ({ service }: { service: Service }) => {
  const blocks = serviceBlocks(service);
  const number = formatServiceNumber(service.number);

  return (
    <motion.article
      className="group relative flex flex-col rounded-lg overflow-hidden glossy-black border border-border hover:border-primary/50 transition-all duration-500"
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 glow-gold rounded-lg pointer-events-none" />

      {service.image_url && (
        <Link to={`/service/${service.id}`} className="relative block h-44 overflow-hidden">
          <img
            src={service.image_url}
            alt={service.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        </Link>
      )}

      <div className="relative p-6 flex flex-col gap-4 flex-1">
        <div className="flex items-start justify-between gap-4">
          <span className="font-display text-3xl text-primary/60 leading-none">{number}</span>
          <span className="font-display text-xl text-3d-gold whitespace-nowrap">{formatFromPrice(service.price)}</span>
        </div>

        <Link to={`/service/${service.id}`}>
          <h3 className="font-display text-xl text-foreground hover:text-primary transition-colors">{service.name}</h3>
        </Link>

        <p className="text-sm text-muted-foreground font-body leading-relaxed">{service.description}</p>

        {blocks.length > 0 && (
          <dl className="flex flex-col gap-3 pt-4 border-t border-border/50">
            {blocks.map((b) => (
              <div key={b.heading}>
                <dt className="text-xs uppercase tracking-[0.15em] text-primary/80 font-body mb-1">{b.heading}</dt>
                <dd className="text-sm text-foreground/85 font-body leading-relaxed whitespace-pre-line">{b.body}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-4 border-t border-border/50">
          <Link to={`/service/${service.id}/examples`}>
            <RainbowButton variant="filled">
              <Images className="w-4 h-4" /> Примеры работ
            </RainbowButton>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
