import { useEffect, useRef } from 'react';

type Pt = [number, number];
/** Points of the banner's painted arcs (1659×948 picture) that the ribbons flow into. */
const LEFT_ARC: Pt[] = [[400, 34], [200, 88], [66, 200], [18, 350]];
const RIGHT_ARC: Pt[] = [[1290, 14], [1450, 52], [1596, 150], [1652, 296]];
const ART_W = 1659;
const ART_H = 948;
const TONES = ['--gold-light', '--home-arc-turquoise', '--home-arc-fuchsia'];
const SAMPLES = 16;

/** Catmull-Rom spline through the points, sampled evenly per segment. */
const spline = (pts: Pt[]): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < SAMPLES; s++) {
      const t = s / SAMPLES, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t3)) as Pt);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

/** Gold, turquoise and fuchsia ribbons that rise from the logo and flow into the banner's arcs. */
const HeroLogoRibbons = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const css = getComputedStyle(canvas);
    const tones = TONES.map(name => css.getPropertyValue(name).trim());
    let paths: Pt[][] = [];
    let origin: Pt = [0, 0];
    let glowR = 0, scale = 1, ratio = 1, w = 0, h = 0;
    let frame = 0, last = 0, elapsed = 0, settle = 0, visible = true, disposed = false;

    const measure = () => {
      const logo = host.querySelector<HTMLElement>('[data-ribbon-origin]');
      const art = host.querySelector<HTMLElement>('.home-banner-art');
      if (!logo || !art) return;
      const hb = host.getBoundingClientRect(), lb = logo.getBoundingClientRect(), ab = art.getBoundingClientRect();
      if (!ab.width || !lb.height) return;
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const cssH = ab.top - hb.top + ab.height * .4;
      const nw = Math.round(hb.width * ratio), nh = Math.round(cssH * ratio);
      if (nw !== w || nh !== h) {
        w = nw; h = nh;
        canvas.width = w; canvas.height = h;
        canvas.style.height = `${cssH}px`;
      }
      scale = Math.max(.55, Math.min(1.25, ab.width / 1150));
      const cx = lb.left - hb.left + lb.width / 2, cy = lb.top - hb.top + lb.height / 2;
      origin = [cx, cy];
      glowR = lb.height * .95;
      const onArt = ([x, y]: Pt): Pt => [ab.left - hb.left + x / ART_W * ab.width, ab.top - hb.top + y / ART_H * ab.height];
      paths = [LEFT_ARC, RIGHT_ARC].map((arc, side) => {
        const dir = side ? 1 : -1;
        const start: Pt = [cx + dir * lb.height * .42, cy + lb.height * .2];
        // On narrow screens the arc begins right under the logo: join it further along for a smooth sweep.
        const points = (Math.abs(onArt(arc[0])[0] - start[0]) < lb.height ? arc.slice(1) : arc).map(onArt);
        const first = points[0];
        const reach = Math.abs(first[0] - start[0]);
        const mid: Pt = [(start[0] + first[0]) / 2 + dir * Math.min(lb.height * .12, reach * .12), (start[1] + first[1]) / 2 + (first[1] - start[1]) * .1];
        return spline([start, mid, ...points]);
      });
    };

    const paint = () => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!paths.length) return;
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // The logo as the light source.
      const pulse = .2 + Math.sin(elapsed * 1.4) * .07;
      const glow = ctx.createRadialGradient(origin[0], origin[1], 0, origin[0], origin[1], glowR);
      glow.addColorStop(0, `hsl(${tones[0]} / ${pulse})`);
      glow.addColorStop(.5, `hsl(${tones[0]} / ${pulse * .35})`);
      glow.addColorStop(1, `hsl(${tones[0]} / 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(origin[0] - glowR, origin[1] - glowR, glowR * 2, glowR * 2);

      paths.forEach((path, side) => {
        const n = path.length - 1;
        const a = path[0], b = path[n];
        const light = ((elapsed * .2 + side * .45) % 1.4) - .2;
        tones.forEach((tone, c) => {
          const stops = (peak: number) => {
            const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
            const at = (t: number, alpha: number, l = '') => g.addColorStop(Math.min(1, Math.max(0, t)), l ? `hsl(0 0% 100% / ${alpha})` : `hsl(${tone} / ${alpha})`);
            at(0, 0); at(.1, peak * .7); at(.5, peak); at(.82, peak * .6); at(1, 0);
            return g;
          };
          const line = (shift: number) => {
            ctx.beginPath();
            for (let i = 0; i <= n; i++) {
              const t = i / n;
              const p = path[i], q = path[Math.min(n, i + 1)], r = path[Math.max(0, i - 1)];
              const dx = q[0] - r[0], dy = q[1] - r[1], len = Math.hypot(dx, dy) || 1;
              const body = Math.sin(Math.PI * Math.min(1, t * 1.15));
              const braid = Math.sin(t * Math.PI * 3 + c * 2.1 + elapsed * .5) * 9 * scale * body;
              const wave = Math.sin(t * 9 - elapsed * 1.7 + c) * 5 * scale * body;
              const off = braid + wave + shift * (.4 + body);
              const x = p[0] - dy / len * off, y = p[1] + dx / len * off;
              if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
            }
            ctx.stroke();
          };
          ctx.strokeStyle = stops(.13);
          ctx.lineWidth = 13 * scale;
          line(0);
          ctx.strokeStyle = stops(.85);
          ctx.lineWidth = Math.max(.8, 1.3 * scale);
          for (let j = -2; j <= 2; j++) line(j * 2.1 * scale);
          // Light running from the logo toward the banner.
          const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
          const clamp = (t: number) => Math.min(1, Math.max(0, t));
          g.addColorStop(clamp(light - .13), 'hsl(0 0% 100% / 0)');
          g.addColorStop(clamp(light), `hsl(0 0% 100% / ${light > 0 && light < 1 ? .75 : 0})`);
          g.addColorStop(clamp(light + .13), 'hsl(0 0% 100% / 0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 2.4 * scale;
          line(0);
        });
      });
      ctx.globalCompositeOperation = 'source-over';
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || reduced.matches || !visible || document.hidden) return;
      if (now - last >= 1000 / 30) {
        elapsed += last ? Math.min((now - last) / 1000, .1) : 0;
        last = now;
        if (settle < 90) { settle++; measure(); }
        paint();
      }
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      measure();
      paint();
      if (!reduced.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const sizeObserver = new ResizeObserver(() => { measure(); paint(); });
    sizeObserver.observe(host);
    const viewObserver = new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); sync(); });
    viewObserver.observe(canvas);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return <canvas ref={canvasRef} className="home-logo-ribbons" aria-hidden="true" />;
};

export default HeroLogoRibbons;
