import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import TGLogo from '@/components/TGLogo';
import Sparkles from '@/components/Sparkles';
import DiamondIcon from '@/components/DiamondIcon';
import { Button } from '@/components/ui/button';
import GoldSparks from '@/components/GoldSparks';
import BrandRoundIcon from '@/components/BrandRoundIcon';
import ContactIcons from '@/components/ContactIcons';
import HeroLivingRibbons from '@/components/HeroLivingRibbons';
import HeroBannerText from '@/components/HeroBannerText';
import HeroLogoRibbons from '@/components/HeroLogoRibbons';
import { formatFromPrice, formatServiceNumber } from '@/lib/catalog';
import {
  type HomeIcon, HOME_ABOUT, HOME_BUSINESS, HOME_CONTACT, HOME_INTRO, HOME_PROCESS, HOME_SERVICES_TITLE, HOME_SERVICES_LEAD, HOME_SERVICES_ACTION, HOME_SKILLS, HOME_TOOLS,
} from '@/lib/home';
import heroBanner from '@/assets/home/tanya-gaiduk-hero-golden-hall.jpg.asset.json';

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.08 },
});

const SectionTitle = ({ children }: { children: string }) => (
  <h2 className="text-center font-display text-3xl md:text-4xl text-3d-gold text-balance">{children}</h2>
);

const TextCard = ({ title, text, index, badge, icon }: { title: string; text: string; index: number; badge?: string; icon: HomeIcon }) => (
  <motion.div className="home-card p-7 rounded-lg" {...fadeUp(index)}>
    <GoldSparks />
    <div className="mb-4 flex items-center justify-between gap-3">
      <BrandRoundIcon name={icon} />
      {badge && <span className="font-display text-3xl leading-none text-primary/70">{badge}</span>}
    </div>
    <h3 className="home-card-title font-display text-xl mb-3">{title}</h3>
    <p className="home-card-text text-sm font-body leading-relaxed">{text}</p>
  </motion.div>
);

const Note = ({ children }: { children: string }) => (
  <p className="mx-auto mt-6 max-w-3xl text-center font-body text-base leading-relaxed text-foreground/80">{children}</p>
);

const Index = () => {
  const { data: services } = useQuery({
    queryKey: ['home-services'],
    queryFn: async () => {
      const { data } = await supabase.from('services').select('*').eq('is_active', true).order('number');
      return data || [];
    },
  });

  return (
    <div className="home-page min-h-screen">
      {/* Hero */}
      <section id="intro" className="relative flex items-center justify-center pt-24 pb-7 md:pb-10">

        <div className="relative z-10 w-full text-center px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="relative" data-ribbon-origin>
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
            <span className="home-hero-vault" aria-hidden="true" />
            <div className="home-banner">
              <div className="home-banner-art">
                <img
                  src={heroBanner.url}
                  alt="Таня Гайдук, специалист по работе с ИИ. Искусство технологий"
                  width={1659}
                  height={948}
                  className="block h-auto w-full"
                />
                <HeroLivingRibbons src={heroBanner.url} />
                <span className="home-banner-orb" aria-hidden="true" />
                <span className="home-banner-glint" aria-hidden="true" />
                <span className="home-banner-sparks" aria-hidden="true">
                  {Array.from({ length: 7 }, (_, k) => <span key={k} className="home-spark" />)}
                </span>
                <span className="home-banner-underline" aria-hidden="true" />
                <span className="home-banner-tint" aria-hidden="true" />
                <span className="home-banner-sunset" aria-hidden="true" />
                <span className="home-banner-sunset" data-side="right" aria-hidden="true" />
              </div>
              <HeroBannerText />
            </div>
          </motion.div>
          <HeroLogoRibbons />

          <motion.div
            className="mx-auto mt-6 flex max-w-3xl flex-col gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {HOME_INTRO.map(p => (
              <p key={p} className="font-body text-base md:text-lg font-light leading-relaxed text-foreground/85">{p}</p>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }} className="mt-8">
            <Button asChild size="lg"><Link to="/catalog">Каталог услуг <ArrowRight className="w-4 h-4" /></Link></Button>
          </motion.div>
        </div>
      </section>

      {/* About the project */}
      <section className="home-section">
        <div className="container mx-auto">
          <SectionTitle>{HOME_ABOUT.title}</SectionTitle>
          <p className="mt-4 text-center font-body text-sm uppercase tracking-[0.2em] text-primary/80">{HOME_ABOUT.subtitle}</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {HOME_ABOUT.cards.map((c, i) => <TextCard key={c.title} title={c.title} text={c.text} icon={c.icon} index={i} />)}
          </div>
          <Note>{HOME_ABOUT.note}</Note>
          <p className="mt-6 text-center font-display text-xl italic text-3d-gold">{HOME_ABOUT.motto}</p>
        </div>
      </section>

      {/* What business gets: names and descriptions come from the catalog */}
      <section id="business" className="scroll-mt-20 home-section">
        <div className="container mx-auto">
          <SectionTitle>{HOME_BUSINESS.title}</SectionTitle>
          <Note>{HOME_BUSINESS.lead}</Note>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(services ?? []).map((s, i) => (
              <motion.div key={s.id} className="home-card rounded-lg" {...fadeUp(i)}>
                <GoldSparks />
                <Link to={`/service/${s.id}`} className="relative z-[3] block h-full p-7">
                  <span className="mb-3 block font-display text-3xl leading-none text-primary/60">{formatServiceNumber(s.number)}</span>
                  <h3 className="home-card-title font-display text-xl mb-3">{s.name}</h3>
                  <p className="home-card-text text-sm font-body leading-relaxed">{s.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="home-section">
        <div className="container mx-auto">
          <SectionTitle>{HOME_SKILLS.title}</SectionTitle>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HOME_SKILLS.cards.map((c, i) => <TextCard key={c.title} title={c.title} text={c.text} icon={c.icon} index={i} />)}
          </div>
          <Note>{HOME_SKILLS.note}</Note>
        </div>
      </section>

      {/* Process */}
      <section className="home-section">
        <div className="container mx-auto">
          <SectionTitle>{HOME_PROCESS.title}</SectionTitle>
          <ol className="mt-8 grid list-none grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOME_PROCESS.steps.map((c, i) => (
              <li key={c.title} className="[&>*]:h-full"><TextCard title={c.title} text={c.text} icon={c.icon} index={i} badge={String(i + 1).padStart(2, '0')} /></li>
            ))}
          </ol>
          <Note>{HOME_PROCESS.note}</Note>
        </div>
      </section>

      {/* Services from the catalog */}
      {services && services.length > 0 && (
        <section id="services" className="scroll-mt-20 home-section">
          <div className="container mx-auto">
            <SectionTitle>{HOME_SERVICES_TITLE}</SectionTitle>
            <motion.div className="home-card mx-auto mt-8 max-w-3xl rounded-lg p-6 md:p-9" {...fadeUp()}>
              <GoldSparks />
              <p className="home-card-text text-center font-body">{HOME_SERVICES_LEAD}</p>
              <ul className="mt-6 list-none divide-y divide-primary/20">
                {services.map(s => (
                  <li key={s.id}>
                    <Link to={`/service/${s.id}`} className="group flex items-baseline gap-4 py-3">
                      <span className="font-display text-lg text-primary/70">{formatServiceNumber(s.number)}</span>
                      <span className="home-card-title min-w-0 flex-1 font-display text-lg leading-snug transition-colors group-hover:text-gold-light">{s.name}</span>
                      <span className="whitespace-nowrap font-display text-lg text-primary">{formatFromPrice(s.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-7 text-center">
                <Button asChild size="lg"><Link to="/catalog">{HOME_SERVICES_ACTION} <ArrowRight className="w-4 h-4" /></Link></Button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Tools */}
      <section className="home-section">
        <div className="container mx-auto">
          <SectionTitle>{HOME_TOOLS.title}</SectionTitle>
          <ul className="mx-auto mt-8 flex max-w-4xl list-none flex-wrap justify-center gap-3">
            {HOME_TOOLS.items.map(t => (
              <li key={t} className="rounded-full border border-primary/40 px-4 py-2 font-body text-sm text-foreground/85">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 home-section">
        <motion.div className="home-card mx-auto max-w-4xl rounded-lg p-8 md:p-12 text-center" {...fadeUp()}>
          <GoldSparks />
          <h2 className="font-display text-3xl md:text-4xl text-3d-gold">{HOME_CONTACT.title}</h2>
          <p className="mt-4 font-display text-xl italic text-foreground">{HOME_CONTACT.motto}</p>
          <p className="home-card-text mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed">{HOME_CONTACT.text}</p>

          <h3 className="home-card-title mt-10 font-display text-2xl font-bold">{HOME_CONTACT.extraTitle}</h3>
          <ul className="home-directions relative z-[3] mt-6">
            {HOME_CONTACT.extra.map(e => {
              const body = <><BrandRoundIcon name={e.icon} size="lg" /><span className="home-card-text font-body text-sm font-bold leading-snug">{e.label}</span></>;
              return (
                <li key={e.label}>
                  {e.href
                    ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="home-direction contact-icons-link">{body}</a>
                    : <span className="home-direction">{body}</span>}
                </li>
              );
            })}
          </ul>

          <ContactIcons className="relative z-[3] mt-10" />
          <p className="mt-10 font-body text-xs uppercase tracking-[0.2em] text-foreground/60">{HOME_CONTACT.tagline}</p>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
