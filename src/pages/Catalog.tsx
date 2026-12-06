import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import ServiceCard from '@/components/ServiceCard';
import DiamondIcon from '@/components/DiamondIcon';
import { motion } from 'framer-motion';
import { formatFromPrice, PRICE_NOTE, TURNKEY_OFFER } from '@/lib/catalog';

const Catalog = () => {
  const { data: services, isLoading, isError } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('number');
      if (error) throw error;
      return data || [];
    },
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl text-3d-gold flex items-center gap-3">
            <DiamondIcon className="w-6 h-6" />
            Каталог услуг
          </h1>
          <p className="mt-3 text-muted-foreground font-body text-lg">
            Премиальные digital-решения для вашего бизнеса
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 rounded-lg bg-secondary animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <p className="text-center text-muted-foreground font-body py-20 text-lg">
            Не удалось загрузить каталог. Обновите страницу.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services?.map((s) => <ServiceCard key={s.id} service={s} />)}
            </div>

            <motion.section
              aria-labelledby="turnkey-title"
              className="mt-10 rounded-lg glossy-black border border-primary/40 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="min-w-0">
                <h2 id="turnkey-title" className="font-display text-2xl md:text-3xl text-foreground flex items-start gap-3">
                  <DiamondIcon className="w-5 h-5 mt-1.5 shrink-0" />
                  {TURNKEY_OFFER.title}
                </h2>
                <p className="mt-3 text-muted-foreground font-body leading-relaxed">{TURNKEY_OFFER.text}</p>
              </div>
              <span className="font-display text-3xl text-3d-gold whitespace-nowrap md:pl-8">
                {formatFromPrice(TURNKEY_OFFER.price)}
              </span>
            </motion.section>

            <p className="mt-8 text-center text-sm text-muted-foreground font-body">{PRICE_NOTE}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Catalog;
