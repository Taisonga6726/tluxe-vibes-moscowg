import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import DiamondIcon from '@/components/DiamondIcon';
import { formatServiceNumber } from '@/lib/catalog';
import { visibleScreenshots } from '@/lib/cases';
import { isUuid } from '@/lib/utils';

const ServiceExamples = () => {
  const { id } = useParams();
  const validId = isUuid(id);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['service-examples', id],
    queryFn: async () => {
      const { data: service, error } = await supabase
        .from('services')
        .select('id, name, number')
        .eq('id', id!)
        .eq('is_active', true)
        .maybeSingle();
      if (error) throw error;
      if (!service) return null;
      const { data: cases, error: casesError } = await supabase
        .from('cases')
        .select('id, slug, title, project_type, status_label, summary, screenshots, video_poster_url')
        .eq('service_id', service.id)
        .eq('is_published', true)
        .order('sort_order');
      if (casesError) throw casesError;
      return { service, cases: cases || [] };
    },
    enabled: validId,
  });

  if (validId && isLoading) {
    return <div className="min-h-screen pt-24 flex items-center justify-center"><div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!data) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center gap-4 text-center px-4">
        <p className="text-muted-foreground font-body text-lg">
          {isError ? 'Не удалось загрузить примеры работ. Обновите страницу.' : 'Услуга не найдена'}
        </p>
        <Link to="/catalog" className="text-primary font-body hover:underline">← Назад в каталог услуг</Link>
      </div>
    );
  }

  const { service, cases } = data;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Назад в каталог услуг
        </Link>

        <motion.header className="mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs uppercase tracking-[0.2em] text-primary/80 font-body flex items-center gap-1.5 mb-4">
            <DiamondIcon className="w-3 h-3" /> Услуга {formatServiceNumber(service.number)} · {service.name}
          </span>
          <h1 className="font-display text-3xl md:text-5xl text-3d-gold leading-tight">Примеры работ</h1>
        </motion.header>

        {cases.length === 0 ? (
          <div className="rounded-lg border border-primary/30 bg-card/80 p-8 text-center">
            <p className="text-foreground/90 font-body text-lg mb-6">Примеры работ готовятся</p>
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded border border-primary/40 text-primary font-body text-sm uppercase tracking-wider hover:border-primary hover:bg-primary/10 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Назад в каталог услуг
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((c, i) => {
              const cover = c.video_poster_url || visibleScreenshots(c.screenshots)[0]?.src;
              return (
                <motion.article
                  key={c.id}
                  className="group flex flex-col rounded-lg overflow-hidden glossy-black border border-border hover:border-primary/50 transition-colors duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {cover && (
                    <Link to={`/cases/${c.slug}`} className="block aspect-video overflow-hidden">
                      <img src={cover} alt={c.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </Link>
                  )}
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <h2 className="font-display text-2xl text-foreground">{c.title}</h2>
                    {c.project_type && (
                      <span className="text-xs uppercase tracking-wider text-primary font-body">{c.project_type}</span>
                    )}
                    {c.status_label && <p className="text-xs text-muted-foreground font-body">{c.status_label}</p>}
                    {c.summary && <p className="text-sm text-foreground/85 font-body leading-relaxed">{c.summary}</p>}
                    <Link
                      to={`/cases/${c.slug}`}
                      className="mt-auto inline-flex items-center gap-2 pt-3 text-primary font-body text-sm uppercase tracking-wider hover:text-gold-light transition-colors"
                    >
                      Смотреть кейс <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceExamples;
