import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Images, PlayCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import BrandPortfolioHeader from '@/components/BrandPortfolioHeader';
import BrandSilkBackground from '@/components/BrandSilkBackground';
import { Button } from '@/components/ui/button';
import CaseGallery from '@/components/case/CaseGallery';
import CaseVideo from '@/components/case/CaseVideo';
import { nextPortfolioProject, projectAction, visibleScreenshots, visibleSections } from '@/lib/cases';

const CaseDetail = () => {
  const { slug } = useParams();

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [slug]);

  const { data: portfolio = [] } = useQuery({
    queryKey: ['portfolio-navigation'],
    queryFn: async () => {
      const { data: services, error: servicesError } = await supabase.from('services').select('id, number').eq('is_active', true);
      if (servicesError) throw servicesError;
      if (!services?.length) return [];
      const { data: projects, error } = await supabase.from('cases').select('slug, title, service_id, sort_order, is_published').eq('is_published', true).in('service_id', services.map(service => service.id));
      if (error) throw error;
      return (projects ?? []).map(project => ({
        slug: project.slug, title: project.title, sortOrder: project.sort_order,
        isPublished: project.is_published,
        serviceNumber: services.find(service => service.id === project.service_id)?.number ?? Number.MAX_SAFE_INTEGER,
      }));
    },
  });

  const { data: item, isLoading, isError } = useQuery({
    queryKey: ['case', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data, error } = await supabase.from('cases').select('*').eq('slug', slug).eq('is_published', true).maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-muted-foreground font-body">
          {isError ? 'Не удалось загрузить кейс. Обновите страницу.' : 'Кейс не найден'}
        </p>
        <Link to="/catalog" className="text-primary font-body hover:underline">← Назад в каталог услуг</Link>
      </div>
    );
  }

  const sections = visibleSections(item.sections);
  const screenshots = visibleScreenshots(item.screenshots);
  const action = projectAction(item.project_url);
  const link = action.href;
  const next = nextPortfolioProject(portfolio, item.slug);
  const hasDemo = screenshots.length > 0 || !!item.video_url || !!link;

  return (
    <div className="brand-portfolio min-h-screen pt-16 pb-20">
      <BrandSilkBackground />
      <BrandPortfolioHeader title={item.title} label="Пример работы">
          {(item.project_type || item.status_label) && (
            <div className="flex flex-wrap gap-3 mb-6">
              {item.project_type && (
                <span className="brand-accent-label px-4 py-2 rounded border border-primary/40 font-body text-xs uppercase tracking-wider">
                  {item.project_type}
                </span>
              )}
              {item.status_label && (
                <span className="px-4 py-2 rounded border border-border bg-secondary text-secondary-foreground font-body text-xs">
                  {item.status_label}
                </span>
              )}
            </div>
          )}

          {item.summary && (
            <p className="text-lg md:text-xl text-foreground/90 font-body leading-relaxed max-w-3xl">{item.summary}</p>
          )}
      </BrandPortfolioHeader>
      <div className="brand-portfolio-content px-4 pt-8 md:pt-10">
      <div className="container mx-auto max-w-5xl">
        {/* Описание проекта */}
        {sections.length > 0 && (
          <section className="brand-case-description mb-8 rounded-lg p-4 sm:p-6" aria-labelledby="case-description">
            <h2 id="case-description" className="font-display text-2xl text-foreground border-b border-primary/20 pb-3 mb-4">
              Описание проекта
            </h2>
            <div className="md:columns-2 gap-x-8">
              {sections.map((section, i) => (
                <motion.div
                  key={section.heading}
                  className="min-w-0 break-inside-avoid pb-4 last:pb-0"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <h3 className="font-display text-base text-primary mb-1">{section.heading}</h3>
                  <p className="text-sm text-foreground/85 font-body leading-relaxed whitespace-pre-line break-words">
                    {section.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Визуальная демонстрация */}
        {hasDemo && (
          <section aria-labelledby="case-demo">
            <h2 id="case-demo" className="brand-case-demo-heading font-display text-2xl md:text-3xl mb-8">
              Визуальная демонстрация проекта
            </h2>

            {screenshots.length > 0 && (
              <div className="mb-12">
                <h3 className="font-body text-sm uppercase tracking-[0.2em] brand-accent-label flex items-center gap-2 mb-5">
                  <Images className="w-4 h-4" /> Скриншоты
                </h3>
                <CaseGallery key={item.slug} screenshots={screenshots} />
              </div>
            )}

            {item.video_url && (
              <div className="mb-12">
                <h3 className="font-body text-sm uppercase tracking-[0.2em] brand-accent-label flex items-center gap-2 mb-5">
                  <PlayCircle className="w-4 h-4" /> Видеодемонстрация
                </h3>
                <CaseVideo key={item.video_url} src={item.video_url} poster={item.video_poster_url} title={item.title} />
              </div>
            )}

          </section>
        )}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-4 pt-2">
                <div className="catalog-button-frame relative rounded-md p-px">
                  {link ? (
                  <Button asChild className="catalog-work-button relative z-10 h-auto w-full whitespace-normal px-6 py-3 font-body">
                    <a href={link} target="_blank" rel="noopener noreferrer">Посмотреть кейс <ExternalLink className="w-4 h-4" /></a>
                  </Button>
                  ) : (
                    <Button disabled={action.disabled} className="catalog-work-button relative z-10 h-auto w-full whitespace-normal px-6 py-3 font-body">
                      Посмотреть кейс <ExternalLink className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              <Button asChild variant="outline" className="brand-back-button h-auto whitespace-normal px-6 py-3 font-body">
                <Link to="/catalog"><ArrowLeft className="w-4 h-4" /> Назад в каталог услуг</Link>
              </Button>
              {next && <Button asChild variant="outline" className="brand-next-button h-auto whitespace-normal px-6 py-3 font-body">
                <Link to={`/cases/${next.slug}`} title={next.title}>Следующий проект <ArrowRight className="w-4 h-4" /></Link>
              </Button>}
            </div>
      </div>
      </div>
    </div>
  );
};

export default CaseDetail;
