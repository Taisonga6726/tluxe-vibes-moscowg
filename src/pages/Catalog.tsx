import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import ServiceCard from '@/components/ServiceCard';
import DiamondIcon from '@/components/DiamondIcon';
import { motion } from 'framer-motion';

const categories = [
  { key: 'all', label: 'Все услуги' },
  { key: 'development', label: 'Разработка сайтов' },
  { key: 'ai', label: 'AI / Vibe-coding' },
  { key: 'digital', label: 'Полный цикл digital' },
];

const Catalog = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const { data: services, isLoading } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data } = await supabase.from('services').select('*').order('created_at');
      return data || [];
    },
  });

  const filtered = activeCategory === 'all'
    ? services
    : services?.filter(s => s.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-3d-gold flex items-center gap-3">
            <DiamondIcon className="w-6 h-6" />
            Каталог услуг
          </h1>
          <p className="mt-3 text-muted-foreground font-body text-lg">
            Премиальные digital-решения для вашего бизнеса
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map(c => (
            <button
              key={c.key}
              onClick={() => setActiveCategory(c.key)}
              className={`px-5 py-2.5 rounded font-body text-sm tracking-wider transition-all duration-300 ${
                activeCategory === c.key
                  ? 'bg-primary text-primary-foreground glow-gold'
                  : 'bg-secondary text-secondary-foreground hover:border-primary/50 border border-border'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 rounded-lg bg-secondary animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered?.map(s => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        )}

        {filtered?.length === 0 && !isLoading && (
          <p className="text-center text-muted-foreground font-body py-20 text-lg">
            В этой категории пока нет услуг
          </p>
        )}
      </div>
    </div>
  );
};

export default Catalog;
