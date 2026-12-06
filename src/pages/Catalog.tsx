import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import CatalogServiceCard from '@/components/CatalogServiceCard';
import { Gem } from 'lucide-react';
import TGLogo from '@/components/TGLogo';
import silkAsset from '@/assets/catalog-silk.png.asset.json';
import '@/styles/catalog.css';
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
    <div className="catalog-page min-h-screen pt-16 pb-16">
      <section className="catalog-masthead relative overflow-hidden">
        <img src={silkAsset.url} alt="" className="catalog-masthead-image absolute inset-0 h-full w-full object-cover" />
        <div className="catalog-masthead-shade absolute inset-0" />
        <div className="container relative mx-auto px-4 py-10 md:py-12">
          <div className="catalog-brand-label mb-5 flex items-center gap-4 font-body text-xs sm:text-sm">
            <TGLogo size="sm" /><span>Таня Гайдук · Тонкая Грань</span>
          </div>
          <h1 className="catalog-heading font-display text-4xl leading-tight md:text-5xl">Каталог услуг</h1>
          <p className="catalog-subtitle mt-4 max-w-md font-body text-base leading-relaxed md:text-lg">Премиальные digital-решения для вашего бизнеса</p>
        </div>
      </section>
      <div className="catalog-services px-4 pt-8 md:pt-10">
      <div className="container mx-auto px-0 sm:px-4">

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
              {services?.map((s) => <CatalogServiceCard key={s.id} service={s} />)}
            </div>

            <section
              aria-labelledby="turnkey-title"
              className="catalog-turnkey mt-10 px-4 py-8 md:px-8 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            >
              <div className="min-w-0">
                <h2 id="turnkey-title" className="font-display text-2xl md:text-3xl text-foreground flex items-start gap-3">
                  <Gem className="catalog-turnkey-icon w-7 h-7 mt-1 shrink-0" strokeWidth={1.3} />
                  {TURNKEY_OFFER.title}
                </h2>
                <p className="catalog-description mt-3 font-body leading-relaxed md:pl-10">{TURNKEY_OFFER.text}</p>
              </div>
              <span className="catalog-price font-display text-3xl whitespace-nowrap md:pl-8">
                {formatFromPrice(TURNKEY_OFFER.price)}
              </span>
            </section>

            <p className="catalog-note mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed font-body">{PRICE_NOTE}</p>
          </>
        )}
      </div>
      </div>
    </div>
  );
};

export default Catalog;
