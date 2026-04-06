import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Check, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { getServiceCase } from '@/lib/serviceImages';
import DiamondIcon from '@/components/DiamondIcon';

const CasePage = () => {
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
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground font-body">Кейс не найден</p>
        <Link to="/catalog" className="text-primary font-body hover:underline">← Вернуться в каталог</Link>
      </div>
    );
  }

  const serviceCase = getServiceCase(service.name);
  const isInCart = items.some(i => i.service.id === service.id);

  if (!serviceCase) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground font-body">Кейс для этой услуги ещё не готов</p>
        <Link to="/catalog" className="text-primary font-body hover:underline">← Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Назад в каталог
        </Link>

        {/* Hero Image */}
        <motion.div
          className="relative rounded-lg overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={serviceCase.image}
            alt={serviceCase.client}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <span className="text-xs uppercase tracking-[0.2em] text-primary/80 font-body flex items-center gap-1.5 mb-2">
              <DiamondIcon className="w-3 h-3" /> Кейс
            </span>
            <h1 className="font-display text-2xl md:text-4xl text-3d-gold">
              {serviceCase.client}
            </h1>
          </div>
        </motion.div>

        {/* Task & Result */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <motion.div
            className="glossy-black border border-border rounded-lg p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display text-lg text-foreground mb-3">Задача</h2>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">{serviceCase.task}</p>
          </motion.div>

          <motion.div
            className="glossy-black border border-primary/30 rounded-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-lg text-primary mb-3">Результат</h2>
            <p className="text-sm text-foreground font-body leading-relaxed font-semibold">{serviceCase.result}</p>
          </motion.div>
        </div>

        {/* What was done */}
        <motion.div
          className="glossy-black border border-border rounded-lg p-6 md:p-8 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-display text-xl text-foreground mb-6">Что было сделано</h2>
          <div className="space-y-4">
            {serviceCase.details.map((detail, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="glossy-black border border-primary/30 rounded-lg p-6 md:p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="font-display text-xl text-3d-gold mb-2">Хотите такой же результат?</h3>
          <p className="text-sm text-muted-foreground font-body mb-6">
            Услуга «{service.name}» — от {service.price.toLocaleString('ru-RU')} ₽
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => !isInCart && addItem(service)}
              className={`flex items-center gap-2 px-6 py-3 rounded font-body text-sm transition-all duration-300 ${
                isInCart
                  ? 'bg-primary/20 text-primary cursor-default'
                  : 'bg-primary text-primary-foreground hover:glow-gold-strong'
              }`}
            >
              {isInCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              {isInCart ? 'В корзине' : 'Добавить в корзину'}
            </button>
            <Link
              to={`/service/${service.id}`}
              className="px-6 py-3 rounded border border-border text-foreground font-body text-sm hover:border-primary/50 transition-colors"
            >
              Подробнее об услуге
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CasePage;
