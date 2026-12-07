import { useEffect, useRef, useState } from 'react';
import silk from '@/assets/brand-side-braid.webp.asset.json';
import gold from '@/assets/brand-ribbon-gold.png.asset.json';
import turquoise from '@/assets/brand-ribbon-turquoise.png.asset.json';
import fuchsia from '@/assets/brand-ribbon-fuchsia.png.asset.json';

const ribbons = [gold, turquoise, fuchsia];

function LivingRibbons() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let frame = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    let lastFrame = 0;
    let elapsed = 0;
    let images: HTMLImageElement[] = [];

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || reducedMotion.matches || !visible || document.hidden || !images.length) return;
      if (now - lastFrame >= 1000 / 30) {
        elapsed += lastFrame ? Math.min((now - lastFrame) / 1000, .1) : 0;
        lastFrame = now;
        context.clearRect(0, 0, width, height);
        const inset = width * .055;
        const ribbonWidth = width - inset * 2;
        images.forEach((image, index) => {
          // A travelling bend, not a hue filter or a translated duplicate.
          // The shared bend keeps crossings together; a smaller individual bend
          // gives each original-colour ribbon its own breath of air.
          for (let y = 0; y < height; y += 3) {
            const position = y / height;
            const wave = position * Math.PI * 3.4 - elapsed * .92;
            const bend = Math.sin(wave) * width * .035;
            const breath = Math.sin(wave * 1.25 - index * .8) * width * .008;
            const stripHeight = Math.min(3.35, height - y);
            context.drawImage(
              image, 0, position * image.height,
              image.width, stripHeight / height * image.height,
              inset + bend + breath, y, ribbonWidth, stripHeight,
            );
          }
        });
        setReady(true);
      }
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      if (reducedMotion.matches) setReady(false);
      if (!reducedMotion.matches && visible && !document.hidden && images.length) {
        frame = requestAnimationFrame(draw);
      }
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      sync();
    });
    intersection.observe(canvas);
    reducedMotion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    Promise.all(ribbons.map(asset => new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = asset.url;
    }))).then(loaded => {
      if (disposed) return;
      images = loaded;
      resize();
      sync();
    }).catch(() => { /* Keep the original ornament if a layer cannot load. */ });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      reducedMotion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className="brand-silk-wave" data-living={ready}>
      <img src={silk.url} alt="" className="brand-silk-ribbon brand-silk-still" />
      <canvas ref={canvasRef} className="brand-silk-canvas" />
    </div>
  );
}

export default function BrandSilkBackground({ className = '' }: { className?: string }) {
  return (
    <div className={`brand-silk-background ${className}`.trim()} aria-hidden="true">
      <div className="brand-silk-viewport">
        {['left', 'right'].map(side => (
          <div key={side} className={`brand-silk-edge brand-silk-${side}`}>
            <LivingRibbons />
          </div>
        ))}
      </div>
    </div>
  );
}