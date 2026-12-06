import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CaseScreenshot } from '@/lib/cases';

const CaseGallery = ({ screenshots }: { screenshots: CaseScreenshot[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  const count = screenshots.length;

  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + count) % count)),
    [count],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, step]);

  const current = open === null ? null : screenshots[open];
  const cols = count >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

  return (
    <>
      <div className={`grid grid-cols-1 ${cols} gap-5`}>
        {screenshots.map((shot, i) => (
          <motion.div
            key={shot.src}
            className="group text-left rounded-lg overflow-hidden brand-case-shot transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <Button variant="ghost" onClick={() => setOpen(i)} aria-label={`Увеличить скриншот ${i + 1}: ${shot.title}`} className="relative block h-auto w-full overflow-hidden rounded-none p-0 aspect-[16/10] bg-background">
              <img
                src={shot.src}
                alt={shot.title}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 border border-primary/40 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </Button>
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-primary/80 font-body mb-1.5">
                Скриншот {i + 1}
              </p>
              <h3 className="font-display text-lg text-foreground mb-2">{shot.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{shot.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {current && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
          onClick={() => setOpen(null)}
        >
          <Button
            type="button"
            aria-label="Закрыть"
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:border-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </Button>

          {count > 1 && (
            <>
              <Button
                type="button"
                aria-label="Предыдущий скриншот"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:border-primary transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                type="button"
                aria-label="Следующий скриншот"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:border-primary transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </>
          )}

          <motion.img
            key={current.src}
            src={current.src}
            alt={current.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[78vh] rounded-lg border border-border shadow-2xl object-contain cursor-default"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          />
          <div className="mt-4 max-w-2xl text-center" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-lg text-primary">{current.title}</p>
            <p className="text-sm text-muted-foreground font-body mt-1">{current.caption}</p>
            {count > 1 && (
              <p className="text-xs text-muted-foreground/70 font-body mt-2">
                {(open ?? 0) + 1} / {count}
              </p>
            )}
          </div>
        </div>, document.body
      )}
    </>
  );
};

export default CaseGallery;
