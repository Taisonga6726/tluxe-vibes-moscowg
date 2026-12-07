import { useEffect, useRef } from 'react';

/** Curves traced over the ribbons painted into the hero banner (1659×948), each drawn top to bottom. */
const ARCS: { d: string; tone: 'gold' | 'turquoise' | 'fuchsia'; dur: number; delay: number }[] = [
  // top-left arc
  { d: 'M 520 4 C 380 38, 230 62, 125 118', tone: 'fuchsia', dur: 5.5, delay: 0 },
  { d: 'M 235 4 C 120 34, 42 104, 8 205 S 4 380, 6 430', tone: 'turquoise', dur: 6.5, delay: 1.2 },
  { d: 'M 205 108 C 100 152, 26 232, 10 340 S 12 500, 42 572', tone: 'gold', dur: 7, delay: 2.4 },
  // top-right arc
  { d: 'M 1290 4 C 1450 42, 1600 132, 1652 262', tone: 'gold', dur: 6, delay: .6 },
  { d: 'M 1345 4 C 1482 32, 1608 102, 1652 200', tone: 'gold', dur: 6.8, delay: 3 },
  { d: 'M 1400 4 C 1500 22, 1620 82, 1655 172', tone: 'turquoise', dur: 5.8, delay: 1.8 },
  // bottom-right arc
  { d: 'M 1655 520 C 1620 620, 1520 700, 1392 722', tone: 'gold', dur: 6.4, delay: .3 },
  { d: 'M 1640 560 C 1602 602, 1560 642, 1470 676', tone: 'turquoise', dur: 5.6, delay: 2.1 },
  { d: 'M 1655 625 C 1620 682, 1540 732, 1420 746', tone: 'fuchsia', dur: 6.2, delay: 3.6 },
  { d: 'M 1560 772 C 1640 802, 1660 862, 1622 940', tone: 'turquoise', dur: 5.2, delay: 4.2 },
];

/** Light travelling down the banner's own painted arcs; purely decorative. */
const HeroArcLight = () => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} className="home-hero-arcs" viewBox="0 0 1659 948" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="home-arc-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      {ARCS.map((a, i) => (
        <g key={i} className={`home-arc home-arc-${a.tone}`} style={{ animationDuration: `${a.dur}s`, animationDelay: `${a.delay}s` }}>
          <path d={a.d} pathLength={100} className="home-arc-halo" filter="url(#home-arc-glow)" />
          <path d={a.d} pathLength={100} className="home-arc-core" />
        </g>
      ))}
    </svg>
  );
};

export default HeroArcLight;
