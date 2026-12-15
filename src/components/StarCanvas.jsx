import { useEffect, useRef } from 'react';

const PALETTE = [
  [214, 234, 255],
  [160, 214, 255],
  [92, 214, 255],
  [190, 200, 255],
];

/**
 * Lightweight canvas starfield with slow drift and rare shooting stars.
 * Pauses when off-screen/hidden and renders a single static frame when the
 * visitor prefers reduced motion.
 */
export default function StarCanvas({ density = 0.00011, maxStars = 150, className = '', speed = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars = [];
    let raf = 0;
    let visible = true;
    let last = 0;
    let shot = null;
    let nextShot = 2600 + Math.random() * 3200;

    const makeStars = () => {
      const count = Math.min(maxStars, Math.max(26, Math.round(w * h * density)));
      stars = Array.from({ length: count }, () => {
        const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.25 + 0.25,
          a: Math.random() * 0.55 + 0.2,
          tw: Math.random() * Math.PI * 2,
          tws: 0.4 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * 0.035 * speed,
          vy: -(0.02 + Math.random() * 0.06) * speed,
          c,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      if (reduce) draw(0);
    };

    const drawStar = (s, t) => {
      const flicker = 0.62 + 0.38 * Math.sin(t * 0.001 * s.tws + s.tw);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${(s.a * flicker).toFixed(3)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.r > 1.05) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${(0.08 * flicker).toFixed(3)})`;
        ctx.arc(s.x, s.y, s.r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawShot = (t, dt) => {
      if (!shot && t > nextShot) {
        shot = {
          x: Math.random() * w * 0.7 + w * 0.1,
          y: Math.random() * h * 0.3,
          vx: (0.24 + Math.random() * 0.14) * speed,
          vy: (0.12 + Math.random() * 0.06) * speed,
          life: 0,
          max: 900 + Math.random() * 500,
        };
      }
      if (!shot) return;
      shot.life += dt;
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      const k = Math.min(1, shot.life / shot.max);
      const alpha = Math.sin(k * Math.PI);
      const tail = 120 * speed;
      const grad = ctx.createLinearGradient(shot.x, shot.y, shot.x - shot.vx * tail, shot.y - shot.vy * tail);
      grad.addColorStop(0, `rgba(214,238,255,${(0.85 * alpha).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(92,214,255,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(shot.x, shot.y);
      ctx.lineTo(shot.x - shot.vx * tail, shot.y - shot.vy * tail);
      ctx.stroke();
      if (k >= 1) {
        shot = null;
        nextShot = t + 5200 + Math.random() * 6800;
      }
    };

    const draw = (t) => {
      const dt = Math.min(48, t - last || 16);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduce) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.y < -4) {
            s.y = h + 4;
            s.x = Math.random() * w;
          }
          if (s.x < -4) s.x = w + 4;
          if (s.x > w + 4) s.x = -4;
        }
        drawStar(s, reduce ? 0 : t);
      }
      if (!reduce) drawShot(t, dt);
    };

    const loop = (t) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px' },
    );
    io.observe(canvas);

    if (reduce) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, maxStars, speed]);

  return <canvas ref={ref} className={`star-canvas ${className}`} aria-hidden="true" />;
}
