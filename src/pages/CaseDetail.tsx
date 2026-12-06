import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Images, PlayCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import DiamondIcon from '@/components/DiamondIcon';
import CaseGallery from '@/components/case/CaseGallery';
import CaseVideo from '@/components/case/CaseVideo';
import { projectLink, visibleScreenshots, visibleSections } from '@/lib/cases';

const CaseDetail = () => {
  const { slug } = useParams();

  const { data: item, isLoading, isError } = useQuery({
    queryKey: ['case', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data, error } = await supabase.from('cases').select('*').eq('slug', slug).maybeSingle();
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
  const link = projectLink(item.project_url);
  const hasDemo = screenshots.length > 0 || !!item.video_url || !!link;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Назад в каталог услуг
        </Link>

        {/* Заголовок */}
        <motion.header
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-primary/80 font-body flex items-center gap-1.5 mb-4">
            <DiamondIcon className="w-3 h-3" /> Пример работы
          </span>
          <h1 className="font-display text-3xl md:text-5xl text-3d-gold leading-tight mb-6">{item.title}</h1>

          {(item.project_type || item.status_label) && (
            <div className="flex flex-wrap gap-3 mb-6">
              {item.project_type && (
                <span className="px-4 py-2 rounded border border-primary/40 text-primary font-body text-xs uppercase tracking-wider">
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
        </motion.header>

        {/* Описание проекта */}
        {sections.length > 0 && (
          <section className="mb-12 rounded-lg border border-primary/30 bg-card/80 p-5 sm:p-6" aria-labelledby="case-description">
            <h2 id="case-description" className="font-display text-2xl text-foreground border-b border-primary/20 pb-4 mb-5">
              Описание проекта
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {sections.map((section, i) => (
                <motion.div
                  key={section.heading}
                  className="min-w-0"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <h3 className="font-display text-base text-primary mb-2">{section.heading}</h3>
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
            <h2 id="case-demo" className="font-display text-2xl md:text-3xl text-foreground mb-8">
              Визуальная демонстрация проекта
            </h2>

            {screenshots.length > 0 && (
              <div className="mb-12">
                <h3 className="font-body text-sm uppercase tracking-[0.2em] text-primary/80 flex items-center gap-2 mb-5">
                  <Images className="w-4 h-4" /> Скриншоты
                </h3>
                <CaseGallery screenshots={screenshots} />
              </div>
            )}

            {item.video_url && (
              <div className="mb-12">
                <h3 className="font-body text-sm uppercase tracking-[0.2em] text-primary/80 flex items-center gap-2 mb-5">
                  <PlayCircle className="w-4 h-4" /> Видеодемонстрация
                </h3>
                <CaseVideo src={item.video_url} poster={item.video_poster_url} title={item.title} />
              </div>
            )}

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-4 pt-2">
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-primary text-primary-foreground font-body text-sm font-semibold uppercase tracking-wider hover:glow-gold-strong transition-all duration-300"
                >
                  Посмотреть проект <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded border border-primary/40 text-primary font-body text-sm uppercase tracking-wider hover:border-primary hover:bg-primary/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Назад в каталог услуг
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CaseDetail;
