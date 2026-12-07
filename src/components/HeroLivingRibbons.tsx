import { useEffect, useRef, useState } from 'react';

/** Centre lines of the ribbon groups painted into the banner (1659×948); only these zones move. */
const ZONES: [number, number][][] = [
  [[600, 0], [380, 40], [190, 90], [60, 200], [14, 360], [30, 560]],
  [[1240, 0], [1450, 50], [1600, 150], [1655, 300]],
  [[1659, 480], [1645, 620], [1590, 690]],
  [[1570, 775], [1635, 845], [1657, 948]],
];
/** Name block painted in the picture: left, top, right, bottom. */
const KEEP = [1130, 160, 1600, 480];
const ART_W = 1659;
const ART_H = 948;

/** The banner's own ribbons swaying like fabric, the bend travelling bottom to top along each arc. */
const HeroLivingRibbons = ({ src }: { src: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const base = document.createElement('canvas');
    const pass = document.createElement('canvas');
    const mask = document.createElement('canvas');
    const passCtx = pass.getContext('2d');
    let image: HTMLImageElement | null = null;
    let w = 0, h = 0, frame = 0, last = 0, elapsed = 0, visible = true, disposed = false;

    const resize = () => {
      if (!image) return;
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.round(box.width * ratio);
      h = Math.round(box.height * ratio);
      if (!w || !h) return;
      for (const c of [canvas, base, pass, mask]) { c.width = w; c.height = h; }
      base.getContext('2d')?.drawImage(image, 0, 0, w, h);
      const m = mask.getContext('2d');
      if (!m) return;
      // Feathered zones: stacked strokes fade the moving copy into the still picture.
      m.lineCap = 'round';
      m.lineJoin = 'round';
      m.strokeStyle = 'rgba(0,0,0,.16)';
      for (let i = 0; i < 12; i++) {
        m.lineWidth = (230 - i * 12) / ART_W * w;
        for (const zone of ZONES) {
          m.beginPath();
          zone.forEach(([x, y], k) => m[k ? 'lineTo' : 'moveTo'](x / ART_W * w, y / ART_H * h));
          m.stroke();
        }
      }
      // The name block painted in the picture must stay perfectly still.
      m.globalCompositeOperation = 'destination-out';
      m.fillStyle = 'rgba(0,0,0,.4)';
      for (let i = 0; i < 6; i++) {
        const grow = i * 6;
        m.fillRect((KEEP[0] - grow) / ART_W * w, (KEEP[1] - grow) / ART_H * h, (KEEP[2] - KEEP[0] + grow * 2) / ART_W * w, (KEEP[3] - KEEP[1] + grow * 2) / ART_H * h);
      }
      m.globalCompositeOperation = 'source-over';
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || reduced.matches || !visible || document.hidden || !image || !passCtx || !w) return;
      if (now - last >= 1000 / 30) {
        elapsed += last ? Math.min((now - last) / 1000, .1) : 0;
        last = now;
        const amp = w * .0065;
        const step = 3;
        // Pass 1: sideways bend travelling upward (vertical parts of the arcs).
        passCtx.drawImage(base, 0, 0);
        for (let y = 0; y < h; y += step) {
          const dx = Math.sin(y / h * Math.PI * 4.6 + elapsed * 1.25) * amp;
          passCtx.drawImage(base, 0, y, w, step, dx, y, w, step);
        }
        // Pass 2: vertical bend travelling from the sides toward the middle (top parts of the arcs).
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(pass, 0, 0);
        for (let x = 0; x < w; x += step) {
          const dy = Math.sin(Math.abs(x - w / 2) / w * Math.PI * 7 + elapsed * 1.25) * amp;
          ctx.drawImage(pass, x, 0, step, h, x, dy, step, h);
        }
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(mask, 0, 0);
        setReady(true);
      }
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (reduced.matches) setReady(false);
      else if (visible && !document.hidden && image) frame = requestAnimationFrame(draw);
    };
    const sizeObserver = new ResizeObserver(() => { resize(); });
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); sync(); });
    viewObserver.observe(canvas);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    const img = new Image();
    img.onload = () => { if (disposed) return; image = img; resize(); sync(); };
    img.src = src;

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [src]);

  return <canvas ref={canvasRef} className="home-banner-ribbons" data-living={ready} aria-hidden="true" />;
};

export default HeroLivingRibbons;
