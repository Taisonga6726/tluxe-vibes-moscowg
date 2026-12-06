import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useCart } from '@/contexts/CartContext';
import { ShoppingBag, Check, ArrowLeft, Images } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatFromPrice, formatServiceNumber, serviceBlocks } from '@/lib/catalog';
import { isUuid } from '@/lib/utils';
import BrandSilkBackground from '@/components/BrandSilkBackground';
import { Button } from '@/components/ui/button';
import '@/styles/catalog.css';

const ServiceDetail = () => {
  const { id } = useParams();
  const { addItem, items } = useCart();
  const validId = isUuid(id);

  const { data: service, isLoading, isError } = useQuery({
    queryKey: ['service', id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('id', id)
        .eq('is_active', true)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: validId,
  });

  if (validId && isLoading) {
    return <div className="min-h-screen pt-24 flex items-center justify-center"><div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center gap-4 text-center px-4">
        <p className="text-muted-foreground font-body text-lg">
          {isError ? 'Не удалось загрузить услугу. Обновите страницу.' : 'Услуга не найдена'}
        </p>
        <Link to="/catalog" className="text-primary font-body hover:underline">← Назад к каталогу</Link>
      </div>
    );
  }

  const isInCart = items.some(i => i.service.id === service.id);
  const blocks = serviceBlocks(service);

  return (
    <div className="brand-portfolio min-h-screen pt-24 pb-16 px-4">
      <BrandSilkBackground />
      <div className="brand-portfolio-content container mx-auto max-w-4xl">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-primary font-body text-sm tracking-widest uppercase mb-8 hover:text-gold-light transition-colors">
          <ArrowLeft className="w-4 h-4" /> Назад к каталогу
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-light-card rounded-lg p-5 sm:p-8 md:p-12"
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <span className="catalog-number font-display text-4xl leading-none">{formatServiceNumber(service.number)}</span>
            <span className="catalog-price font-display text-xl sm:text-2xl md:text-3xl whitespace-nowrap">{formatFromPrice(service.price)}</span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl mb-6">{service.name}</h1>

          <p className="text-foreground font-body leading-relaxed text-lg">{service.description}</p>

          {blocks.length > 0 && (
            <dl className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-border">
              {blocks.map((b) => (
                <div key={b.heading} className="min-w-0">
                  <dt className="font-display text-base text-primary mb-2">{b.heading}</dt>
                  <dd className="text-sm text-foreground/85 font-body leading-relaxed whitespace-pre-line">{b.body}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
            <Button asChild variant="outline" className="brand-back-button h-auto whitespace-normal px-6 py-4 font-body font-semibold uppercase text-sm">
              <Link to={`/service/${service.id}/examples`}><Images className="w-5 h-5" /> Примеры работ</Link>
            </Button>
            <Button
              onClick={() => !isInCart && addItem(service)}
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded font-body font-semibold tracking-widest uppercase text-sm transition-all duration-300 ${
                isInCart
                  ? 'bg-primary/20 text-primary cursor-default'
                  : 'bg-primary text-primary-foreground hover:glow-gold-strong hover:scale-105'
              }`}
            >
              {isInCart ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
              {isInCart ? 'Уже в корзине' : 'В корзину'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceDetail;
