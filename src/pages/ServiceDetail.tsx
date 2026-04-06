import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useCart } from '@/contexts/CartContext';
import { ShoppingBag, Check, ArrowLeft, Star } from 'lucide-react';
import DiamondIcon from '@/components/DiamondIcon';
import { motion } from 'framer-motion';

const categoryLabels: Record<string, string> = {
  development: 'Разработка сайтов',
  ai: 'AI / Vibe-coding',
  digital: 'Полный цикл digital',
};

const ServiceDetail = () => {
  const { id } = useParams();
  const { addItem, items } = useCart();

  const { data: service, isLoading } = useQuery({
    queryKey: ['service', id],
    queryFn: async () => {
      const { data } = await supabase.from('services').select('*').eq('id', id!).single();
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return <div className="min-h-screen pt-24 flex items-center justify-center"><div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!service) {
    return <div className="min-h-screen pt-24 text-center text-muted-foreground font-body text-lg">Услуга не найдена</div>;
  }

  const isInCart = items.some(i => i.service.id === service.id);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-primary font-body text-sm tracking-widest uppercase mb-8 hover:text-gold-light transition-colors">
          <ArrowLeft className="w-4 h-4" /> Назад к каталогу
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glossy-black rounded-lg border border-border p-8 md:p-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <DiamondIcon className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.2em] text-primary/70 font-body">
              {categoryLabels[service.category] || service.category}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl text-3d-gold mb-6">{service.name}</h1>

          <p className="text-foreground font-body leading-relaxed text-lg mb-8">{service.description}</p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 py-6 border-t border-b border-border">
            <div>
              <span className="text-sm text-muted-foreground font-body">Стоимость от</span>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-display text-3d-gold">{service.price.toLocaleString('ru-RU')}</span>
                <span className="text-lg text-muted-foreground">₽</span>
              </div>
            </div>

            <button
              onClick={() => !isInCart && addItem(service)}
              className={`flex items-center gap-2 px-8 py-4 rounded font-body font-semibold tracking-widest uppercase text-sm transition-all duration-300 ${
                isInCart
                  ? 'bg-primary/20 text-primary cursor-default'
                  : 'bg-primary text-primary-foreground hover:glow-gold-strong hover:scale-105'
              }`}
            >
              {isInCart ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
              {isInCart ? 'Уже в корзине' : 'В корзину'}
            </button>
          </div>

          {/* Benefits */}
          {service.benefits && service.benefits.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl text-primary mb-6 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Выгоды клиента
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.benefits.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded bg-secondary/50 border border-border/50"
                  >
                    <DiamondIcon className="w-4 h-4 mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground font-body">{b}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceDetail;
