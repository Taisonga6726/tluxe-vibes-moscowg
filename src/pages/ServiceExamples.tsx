import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import BrandPortfolioHeader from '@/components/BrandPortfolioHeader';
import BrandServiceIcon from '@/components/BrandServiceIcon';
import BrandSilkBackground from '@/components/BrandSilkBackground';
import { Button } from '@/components/ui/button';
import GoldSparks from '@/components/GoldSparks';
import { formatServiceNumber, nextService } from '@/lib/catalog';
import { visibleScreenshots } from '@/lib/cases';
import { isUuid } from '@/lib/utils';
import { usePageTitle } from '@/hooks/use-page-title';

const ServiceExamples = () => {
  const { id } = useParams();
  const validId = isUuid(id);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['service-examples', id],
    queryFn: async () => {
      if (!id) return null;
      const { data: service, error } = await supabase
        .from('services')
        .select('id, name, number')
        .eq('id', id)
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
      const { data: services, error: servicesError } = await supabase
        .from('services')
        .select('id, name, number')
        .eq('is_active', true)
        .order('number');
      if (servicesError) throw servicesError;
      return { service, cases: cases || [], next: nextService(services || [], service.id) };
    },
    enabled: validId,
  });

  usePageTitle(data ? `Примеры работ: ${data.service.name}` : null);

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

  const { service, cases, next } = data;

  return (
    <div className="brand-portfolio min-h-screen pt-16 pb-20">
      <BrandSilkBackground />
      <BrandPortfolioHeader title={service.name} label={`Услуга ${formatServiceNumber(service.number)}`} icon={<BrandServiceIcon number={service.number} />} />
      <div className="brand-portfolio-content px-4 pt-8 md:pt-10">
      <div className="container mx-auto max-w-5xl">
        {cases.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-foreground/90 font-body text-lg mb-6">Примеры работ готовятся</p>
            <Button asChild variant="outline" className="brand-back-button h-auto whitespace-normal py-3 font-body">
              <Link to="/catalog"><ArrowLeft className="w-4 h-4" /> Назад в каталог услуг</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((c, i) => {
              const cover = c.video_poster_url || visibleScreenshots(c.screenshots)[0]?.src;
              return (
                <motion.article
                  key={c.id}
                  className="group relative flex flex-col rounded-lg overflow-hidden brand-case-card transition-colors duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <GoldSparks light />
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
                    <div className="catalog-button-frame relative mt-auto rounded-md p-px">
                      <Button asChild className="catalog-work-button relative z-10 h-11 w-full justify-between font-body">
                        <Link to={`/cases/${c.slug}`}>Смотреть кейс <ArrowRight className="w-4 h-4" /></Link>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
        {cases.length > 0 && (
          <nav aria-label="Навигация по услугам" className="mt-14 flex flex-col items-center gap-6 text-center">
            {next && (
              <div className="flex flex-col items-center gap-2">
                <p className="brand-accent-label font-body text-xs uppercase sm:text-sm">Следующая услуга · {formatServiceNumber(next.number)}</p>
                <h2 id="next-service-name" className="catalog-heading portfolio-project-heading max-w-2xl font-display text-2xl font-bold leading-tight md:text-3xl">{next.name}</h2>
              </div>
            )}
            <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
              <Button asChild variant="outline" className="brand-back-button h-11 px-6 font-body">
                <Link to="/catalog"><ArrowLeft className="w-4 h-4 shrink-0" /> Назад в каталог</Link>
              </Button>
              {next && (
                <Button asChild className="h-11 px-6 font-body">
                  <Link to={`/service/${next.id}/examples`} aria-describedby="next-service-name">
                    Следующая услуга <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
      </div>
    </div>
  );
};

export default ServiceExamples;
