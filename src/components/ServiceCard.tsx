import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check, Eye } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import DiamondIcon from './DiamondIcon';
import { getServiceImage, getServiceCase } from '@/lib/serviceImages';
import { RainbowButton } from '@/components/ui/rainbow-borders-button';
import type { Tables } from '@/integrations/supabase/types';

type Service = Tables<'services'>;

const categoryLabels: Record<string, string> = {
  development: 'Разработка сайтов',
  ai: 'AI / Vibe-coding',
  digital: 'Полный цикл digital',
};

const ServiceCard = ({ service }: { service: Service }) => {
  const { addItem, items } = useCart();
  const isInCart = items.some(i => i.service.id === service.id);
  const serviceCase = getServiceCase(service.name);
  const imageUrl = service.image_url || serviceCase?.image || null;

  return (
    <motion.div
      className="group relative rounded-lg overflow-hidden glossy-black border border-border hover:border-primary/50 transition-all duration-500"
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 glow-gold rounded-lg pointer-events-none" />

      {imageUrl && (
        <Link to={`/service/${service.id}`}>
          <div className="relative h-44 overflow-hidden">
            <img
              src={imageUrl}
              alt={service.name}
              loading="lazy"
              width={800}
              height={600}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          </div>
        </Link>
      )}

      {serviceCase && (
        <div className="px-6 pt-3 pb-0">
          <Link
            to={`/case/${service.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-primary/30 text-primary/80 hover:bg-primary/10 hover:text-primary transition-all text-[11px] font-body uppercase tracking-wide"
          >
            <Eye className="w-3 h-3" /> Смотреть кейс
          </Link>
        </div>
      )}

      <div className="relative p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-primary/70 font-body flex items-center gap-1.5">
            <DiamondIcon className="w-3 h-3" />
            {categoryLabels[service.category] || service.category}
          </span>
        </div>

        <Link to={`/service/${service.id}`}>
          <h3 className="font-display text-xl text-foreground group-hover:text-gold-gradient transition-colors cursor-pointer">
            {service.name}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground font-body line-clamp-2 leading-relaxed">
          {service.description}
        </p>

        <div className="flex items-end justify-between mt-auto pt-4 border-t border-border/50">
          <div>
            <span className="text-xs text-muted-foreground font-body">от</span>
            <span className="text-2xl font-display text-3d-gold ml-1">
              {service.price.toLocaleString('ru-RU')}
            </span>
            <span className="text-sm text-muted-foreground ml-1">₽</span>
          </div>

          <button
            onClick={() => !isInCart && addItem(service)}
            className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-body transition-all duration-300 ${
              isInCart
                ? 'bg-primary/20 text-primary cursor-default'
                : 'bg-primary text-primary-foreground hover:glow-gold-strong'
            }`}
          >
            {isInCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            {isInCart ? 'В корзине' : 'Добавить'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
