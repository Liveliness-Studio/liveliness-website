import { useEffect, useState } from 'react';
import Brand from './Brand.jsx';
import { ArrowUpRight, CloseIcon, GitHubIcon, MenuIcon } from './Icons.jsx';
import { HOME_NAV, PRODUCT_NAV, SITE } from '../data/site.js';

export default function Header({ page = 'home' }) {
  const nav = page === 'home' ? HOME_NAV : PRODUCT_NAV;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const cta =
    page === 'home'
      ? { label: '探索 Sprightwork', href: './sprightwork.html' }
      : { label: '获取 Sprightwork', href: '#access' };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return (
    <>
      <header className="site-header" data-solid={scrolled ? 'true' : 'false'} data-open={open}>
        <div className="header-inner">
          <Brand href={page === 'home' ? '#top' : './index.html'} />

          <nav className="site-nav" aria-label="主导航">
            {nav.map((item) => (
              <a
                key={item.id}
                className={`nav-link${item.active ? ' is-active' : ''}${item.accent ? ' is-accent' : ''}`}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-github"
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="在 GitHub 查看 Liveliness-Studio"
            >
              <GitHubIcon size={19} />
            </a>
            <a className="btn btn-amber btn-header" href={cta.href}>
              <span>{cta.label}</span>
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? '关闭菜单' : '打开菜单'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          <p className="mono mobile-menu-label">MENU / 导航</p>
          <nav className="mobile-nav" aria-label="移动端导航">
            {nav.map((item, i) => (
              <a
                key={item.id}
                href={item.href}
                className={`mobile-link${item.active ? ' is-active' : ''}`}
                style={{ '--i': i }}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
              >
                <span className="mobile-link-no mono">0{i + 1}</span>
                <span className="mobile-link-text">{item.label}</span>
                <ArrowUpRight size={24} />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <a className="btn btn-amber btn-lg" href={cta.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {cta.label} <ArrowUpRight />
            </a>
            <div className="mobile-menu-meta mono">
              <span>Liveliness-Studio</span>
              <span>THINK. BUILD. ORBIT.</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
