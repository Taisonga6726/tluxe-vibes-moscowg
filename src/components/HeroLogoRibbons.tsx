import { useEffect, useRef } from 'react';

type Pt = [number, number];
/** Centre lines of the banner's painted ribbons (1659×948 picture) that the logo ribbons flow into. */
const LEFT_ARC: Pt[] = [[430, -8], [294, 14], [182, 56], [90, 125]];
const RIGHT_ARC: Pt[] = [[1290, -34], [1392, -10], [1505, 43], [1590, 113]];
const ART_W = 1659;
const ART_H = 948;
const SAMPLES = 24;
/** Ribbon width in picture pixels where it meets the banner. */
const RIBBON = 84;
/** Light strands per side: colour token, offset across the ribbon, width and strength. Right side carries no gold body, only a thin glint. */
type Strand = [token: string, shift: number, width: number, strength: number];
const STRANDS: Strand[][] = [
  [['--gold-light', -.34, .34, .5], ['--home-arc-turquoise', 0, .42, .6], ['--home-arc-fuchsia', .34, .38, .62]],
  [['--home-arc-fuchsia', -.3, .46, .68], ['--home-arc-turquoise', .26, .44, .62], ['--gold-light', 0, .08, .4]],
];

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

/** Soft ribbons of light rising from the logo and melting into the banner's arcs; the canvas is blurred in CSS, so no edge stays sharp. */
const HeroLogoRibbons = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const style = getComputedStyle(canvas);
    const colors: Record<string, string> = {};
    STRANDS.flat().forEach(([token]) => { colors[token] = style.getPropertyValue(token).trim(); });
    const gold = colors['--gold-light'];
    let paths: Pt[][] = [];
    let origin: Pt = [0, 0];
    let glowR = 0, scale = 1, band = 0, ratio = 1, w = 0, h = 0;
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
      band = ab.width / ART_W;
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
      // The logo as the light source.
      const pulse = .2 + Math.sin(elapsed * 1.4) * .07;
      const glow = ctx.createRadialGradient(origin[0], origin[1], 0, origin[0], origin[1], glowR);
      glow.addColorStop(0, `hsl(${gold} / ${pulse})`);
      glow.addColorStop(.5, `hsl(${gold} / ${pulse * .35})`);
      glow.addColorStop(1, `hsl(${gold} / 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(origin[0] - glowR, origin[1] - glowR, glowR * 2, glowR * 2);

      ctx.lineCap = 'butt';
      ctx.globalCompositeOperation = 'lighter';
      paths.forEach((path, side) => {
        const n = path.length - 1;
        // Fabric sway: the bend travels from the logo toward the banner and dies out where the ribbons join.
        const pts = path.map((p, i): Pt => {
          const t = i / n;
          const q = path[Math.min(n, i + 1)], r = path[Math.max(0, i - 1)];
          const dx = q[0] - r[0], dy = q[1] - r[1], len = Math.hypot(dx, dy) || 1;
          const off = Math.sin(t * 7 - elapsed * 1.5 + side * 2) * 7 * scale * Math.sin(Math.PI * Math.min(1, t * 1.25));
          return [p[0] - dy / len * off, p[1] + dx / len * off];
        });
        const light = ((elapsed * .2 + side * .45) % 1.5) - .25;
        for (let i = 0; i < n; i++) {
          const t = i / n;
          const a = pts[i], b = pts[i + 1];
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
          const grow = Math.min(1, t / .6);
          const height = RIBBON * band * (.12 + .88 * grow * grow * (3 - 2 * grow));
          // Faint at the logo, strongest toward the banner, melting away where the painted arcs take over.
          const rise = Math.min(1, t / .55);
          const alpha = (.3 + .7 * rise * rise) * Math.min(1, t / .1) * Math.min(1, (1 - t) / .25);
          const shine = Math.max(0, 1 - Math.abs(t - light) / .16);
          STRANDS[side].forEach(([token, shift, width, strength], k) => {
            const weave = Math.sin(t * 9 + elapsed * .9 + k * 2.1) * .12;
            const ox = nx * height * (shift + weave), oy = ny * height * (shift + weave);
            ctx.strokeStyle = `hsl(${colors[token]} / ${Math.min(1, alpha * strength * (1 + shine * .8))})`;
            ctx.lineWidth = height * width;
            ctx.beginPath();
            ctx.moveTo(a[0] + ox, a[1] + oy);
            ctx.lineTo(b[0] + ox + (b[0] - a[0]) / len * .6, b[1] + oy + (b[1] - a[1]) / len * .6);
            ctx.stroke();
          });
        }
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
    canvas.dataset.ready = 'true';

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
