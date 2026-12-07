import { useEffect, useRef, useState } from 'react';
import { HOME_BANNER } from '@/lib/home';

/** Types the text out once it scrolls into view; shows it whole when motion is reduced. */
const useTyped = (text: string) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(text.length); return; }
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = window.setInterval(() => setCount(c => {
        if (c >= text.length) { window.clearInterval(timer); return c; }
        return c + 1;
      }), 34);
    }, { threshold: .6 });
    io.observe(el);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [text]);

  return { ref, count };
};

const Typed = ({ term, rest }: { term: string; rest: string }) => {
  const full = term + rest;
  const { ref, count } = useTyped(full);
  const done = count >= full.length;
  const part = (hidden: boolean) => (
    <span className={hidden ? 'home-typed-ghost' : 'home-typed-live'} aria-hidden="true">
      <span className="home-typed-term">{hidden ? term : term.slice(0, count)}</span>
      {hidden ? rest : rest.slice(0, Math.max(0, count - term.length))}
      {!hidden && <span className="home-typed-caret" data-done={done} />}
    </span>
  );
  return (
    <p ref={ref} className="home-banner-note" aria-label={full}>
      {part(true)}
      {part(false)}
      <span className="home-typed-underline" aria-hidden="true" style={{ transform: `scaleX(${count / full.length})` }} />
      <span className="home-note-sparks" aria-hidden="true">
        {Array.from({ length: 4 }, (_, k) => <span key={k} className="home-spark" />)}
      </span>
    </p>
  );
};

/** The banner's wording as live text laid over the picture (beside it on small screens). */
const HeroBannerText = () => {
  const words = HOME_BANNER.headline.split(' ');
  return (
    <div className="home-banner-text">
      <span className="home-banner-vibe" aria-hidden="true">{HOME_BANNER.vibe.split(' ').map(part => (
          <span key={part} className="home-vibe-word" data-text={part}><span className="home-vibe-face">{part}</span></span>
        ))}
        <span className="home-vibe-sparks">{Array.from({ length: 5 }, (_, k) => <span key={k} className="home-spark" />)}</span>
      </span>
      <span className="home-banner-vibe-line" aria-hidden="true" />
      <p className="home-banner-headline" aria-label={`${HOME_BANNER.headline} ${HOME_BANNER.headlineJoin} ${HOME_BANNER.headlineAccent}`}>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <span key={i} className="home-banner-word" style={{ animationDelay: `${.5 + i * .16}s` }}>{word} </span>
          ))}
          <br />
          <span className="home-banner-word" style={{ animationDelay: `${.5 + words.length * .16}s` }}>{HOME_BANNER.headlineJoin} </span>
          <span className="home-banner-accent" style={{ animationDelay: `${.5 + (words.length + 1) * .16}s` }}>{HOME_BANNER.headlineAccent}</span>
        </span>
      </p>
      <p className="home-banner-lead">{HOME_BANNER.lead}</p>
      <Typed term={HOME_BANNER.noteTerm} rest={HOME_BANNER.note} />
    </div>
  );
};

export default HeroBannerText;
