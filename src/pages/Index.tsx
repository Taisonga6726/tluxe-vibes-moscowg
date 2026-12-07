import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Sparkles as SparklesIcon, Layers } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import TGLogo from '@/components/TGLogo';
import Sparkles from '@/components/Sparkles';
import DiamondIcon from '@/components/DiamondIcon';
import { Button } from '@/components/ui/button';
import ServiceCard from '@/components/ServiceCard';
import GoldSparks from '@/components/GoldSparks';
import BrandSilkBackground from '@/components/BrandSilkBackground';
import '@/styles/catalog.css';
import heroPortrait from '@/assets/home/tanya-gaiduk-art-of-technology.jpg.asset.json';

const Index = () => {
  const { data: services } = useQuery({
    queryKey: ['featured-services'],
    queryFn: async () => {
      const { data } = await supabase.from('services').select('*').eq('is_active', true).order('number').limit(4);
      return data || [];
    },
  });

  const reasons = [
    { icon: Zap, title: 'Скорость', desc: 'Реализация проектов в 3x быстрее благодаря AI-подходу и Vibe-coding методологии' },
    { icon: SparklesIcon, title: 'AI-качество', desc: 'Каждый проект усилен искусственным интеллектом для максимального результата' },
    { icon: Layers, title: 'Полный цикл', desc: 'От идеи до запуска — разработка, дизайн, маркетинг в едином потоке' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden glossy-black pt-24 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsla(43,80%,55%,0.08)_0%,_transparent_70%)]" />
        <BrandSilkBackground className="home-silk" />
        
        <div className="relative z-10 w-full text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              <Sparkles count={24} />
              <TGLogo size="lg" />
            </div>
          </motion.div>

          <h1 className="sr-only">Таня Гайдук — специалист по работе с ИИ. Искусство технологий</h1>

          <motion.div
            className="home-hero-blend relative mx-auto mt-8 w-full max-w-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <img
              src={heroPortrait.url}
              alt="Таня Гайдук, специалист по работе с ИИ. Искусство технологий. Создаю сайты, интерфейсы и digital-проекты"
              width={1659}
              height={948}
              className="home-hero-image block h-auto w-full"
            />
          </motion.div>

          <motion.p
            className="mt-4 text-lg md:text-xl text-muted-foreground font-body font-light max-w-2xl mx-auto tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Премиальные услуги Вайбкодера в Москве — разработка, AI, полный цикл digital
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10"
          >
            <Button asChild size="lg"><Link to="/catalog">Каталог услуг <ArrowRight className="w-4 h-4" /></Link></Button>
          </motion.div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <motion.h2
            className="text-center font-display text-3xl md:text-4xl text-3d-gold mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Почему выбирают меня
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                className="home-card p-8 rounded-lg group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <GoldSparks />
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:glow-gold transition-all duration-500">
                  <r.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{r.title}</h3>
                <p className="text-sm text-foreground/80 font-body leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured services */}
      {services && services.length > 0 && (
        <section className="py-24 px-4 glossy-black">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-display text-3xl text-3d-gold flex items-center gap-3">
                <DiamondIcon className="w-5 h-5" />
                Популярные услуги
              </h2>
              <Link to="/catalog" className="text-primary font-body text-sm tracking-widest uppercase hover:text-gold-light transition-colors flex items-center gap-2">
                Все услуги <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map(s => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-5xl text-3d-gold mb-6">
            Готовы к трансформации?
          </h2>
          <p className="text-muted-foreground font-body mb-10 text-lg">
            Познакомьтесь с моими услугами и примерами выполненных работ
          </p>
          <Button asChild size="lg"><Link to="/catalog">Выбрать услуги <ArrowRight className="w-4 h-4" /></Link></Button>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
