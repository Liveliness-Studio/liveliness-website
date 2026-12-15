import { useEffect, useState } from 'react';
import { SparkIcon } from './Icons.jsx';

/**
 * Cinematic first-visit intro: a centred wordmark over deep space, echoing
 * the Dream_pep opening. Skipped for reduced-motion users and repeat visits
 * inside the same session. Adds `ls-ready` to <body> to release hero copy.
 */
export default function Preloader({ word = 'LIVELINESS', sub = 'STUDIO', meta = 'LOADING THE OBSERVATORY' }) {
  const [phase, setPhase] = useState('init'); // init | leaving | gone

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visited = false;
    try {
      visited = sessionStorage.getItem('ls-intro-seen') === '1';
    } catch {
      visited = false;
    }

    if (reduce || visited) {
      document.body.classList.add('ls-ready');
      setPhase('gone');
      return undefined;
    }

    try {
      sessionStorage.setItem('ls-intro-seen', '1');
    } catch {
      /* storage can be unavailable in private mode — intro still plays */
    }

    document.body.classList.add('is-loading');
    const t1 = window.setTimeout(() => setPhase('leaving'), 1050);
    const t2 = window.setTimeout(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('ls-ready');
      setPhase('gone');
    }, 1780);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.classList.remove('is-loading');
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={`preloader${phase === 'leaving' ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="preloader-grain" />
      <div className="preloader-center">
        <div className="preloader-mark">
          <SparkIcon size={22} />
          <span>LIVELINESS STUDIO™</span>
        </div>
        <div className="preloader-word">{word}</div>
        <div className="preloader-sub">
          <span>{sub}</span>
          <span className="preloader-slash">/</span>
          <span>EST. IN THE ORBIT</span>
        </div>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
      <div className="preloader-meta mono">
        <span>{meta}</span>
        <span>00 → 100</span>
      </div>
    </div>
  );
}
