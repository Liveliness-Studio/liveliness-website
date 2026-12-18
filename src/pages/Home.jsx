import { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Preloader from '../components/Preloader.jsx';
import StarCanvas from '../components/StarCanvas.jsx';
import Ticker from '../components/Ticker.jsx';
import StudioPlates from '../components/StudioPlates.jsx';
import AgentWindowPreview from '../components/AgentWindowPreview.jsx';
import useReveal from '../hooks/useReveal.js';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GitHubIcon,
} from '../components/Icons.jsx';
import { HERO_TAGS, PRINCIPLES, SITE, SYSTEM_INDEX, TEAM_MEMBERS } from '../data/site.js';

const TICKER_ITEMS = [
  'AI AGENTS',
  'DESKTOP SOFTWARE',
  'DESIGN ENGINEERING',
  'SPRIGHTWORK',
  'OPEN SOURCE',
  'LIVELINESS STUDIO',
];

function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section className="hero" id="top" aria-label="Liveliness-Studio 首页">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-fallback" />
        <video
          className={`hero-video${videoReady ? ' is-ready' : ''}`}
          src={SITE.videoFile}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
        />
        <StarCanvas className="hero-stars" density={0.00007} maxStars={80} speed={0.7} />
        <div className="hero-overlay" />
        <div className="hero-grain" />
      </div>

      <div className="container hero-inner">
        <div className="hero-tag reveal-on-load" style={{ '--d': '60ms' }}>
          <span className="tag-square" />
          <span className="mono">[ LS-001 ] / 欢迎访问 LIVELINESS STUDIO</span>
        </div>

        <h1 className="hero-title" aria-label="Liveliness Studio">
          <span className="hero-title-line reveal-on-load" style={{ '--d': '150ms' }}>
            LIVELINESS
          </span>
          <span className="hero-title-line reveal-on-load" style={{ '--d': '260ms' }}>
            STUDIO<span className="amber-text">/</span>
          </span>
        </h1>

        <div className="hero-copy reveal-on-load" style={{ '--d': '400ms' }}>
          <p className="hero-cn-name">Liveliness-Studio</p>
          <p className="hero-lede">
            我们把好奇心做成软件。从桌面工具到 AI Agent，好的软件不只是可用——它应当有生命力，能理解你，也能主动把事情做完。
          </p>
          <div className="hero-actions">
            <a className="btn btn-amber btn-lg" href="./sprightwork.html">
              <span>探索 Sprightwork</span>
              <ArrowUpRight />
            </a>
            <a className="btn btn-ghost-light btn-lg" href="#studio">
              <span>了解工作室</span>
              <ArrowDown />
            </a>
          </div>
        </div>
      </div>

      <div className="container hero-foot">
        <ul className="hero-dots" aria-label="工作室关键词">
          {HERO_TAGS.map((tag, i) => (
            <li key={tag}>
              <span className={`hero-dot${i === 0 ? ' is-primary' : ''}`} />
              {tag}
            </li>
          ))}
        </ul>
        <div className="hero-foot-right">
          <a
            className="hero-credit mono"
            href={SITE.videoCredit}
            target="_blank"
            rel="noopener noreferrer"
          >
            影像资源 · {SITE.videoCreditLabel} ↗
          </a>
          <div className="hero-field mono">
            <span>LS / FIELD STUDY — 001</span>
            <span>THINK. BUILD. ORBIT.</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll mono" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  );
}

function StudioSection() {
  return (
    <section className="section section-studio" id="studio">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">01 / THE STUDIO</span>
          <span className="overline overline-end">LIVELINESS STUDIO / SYSTEMS</span>
        </div>

        <div className="studio-intro">
          <h2 className="display-h2" data-reveal>
            我们造有
            <br />
            生命力的软件<span className="amber-text">/</span>
          </h2>
          <div className="studio-copy" data-reveal style={{ '--d': '120ms' }}>
            <p className="studio-lead">
              Liveliness-Studio 小而专注。我们写代码，也做设计；研究智能体，也在意一个按钮按下去的触感。
            </p>
            <p>
              我们把软件当作有生命的东西来养：它应当感知上下文，理解目标，主动推进，并在不恰当的时刻懂得停下来询问。这正是 Sprightwork 的起点。
            </p>
            <a className="text-link" href="./sprightwork.html">
              认识我们的旗舰作品 <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <StudioPlates />

        <div className="studio-facts" data-reveal>
          <div className="studio-fact">
            <span className="mono">DISCIPLINE / 专注</span>
            <strong>AI Agent × 桌面软件</strong>
          </div>
          <div className="studio-fact">
            <span className="mono">MODE / 方式</span>
            <strong>独立构建 · 开放协作</strong>
          </div>
          <div className="studio-fact">
            <span className="mono">FLAGSHIP / 旗舰</span>
            <strong>Sprightwork</strong>
          </div>
          <div className="studio-fact">
            <span className="mono">STATUS / 状态</span>
            <strong>
              持续构建中 <i className="live-dot" />
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlagshipSection() {
  return (
    <section className="section section-flagship" id="sprightwork">
      <StarCanvas className="flagship-stars" density={0.00008} maxStars={110} speed={0.75} />
      <div className="flagship-glow" aria-hidden="true" />

      <div className="container flagship-inner">
        <div className="section-top section-top-dark" data-reveal>
          <span className="overline">02 / FLAGSHIP SYSTEM</span>
          <span className="overline overline-end">SPRIGHTWORK — AI AGENT</span>
        </div>

        <div className="flagship-grid">
          <div className="flagship-copy">
            <div className="hero-tag flagship-tag" data-reveal>
              <span className="tag-square" />
              <span className="mono">[ SX-001 ] / DESKTOP AGENT</span>
            </div>

            <p className="flagship-kicker mono" data-reveal style={{ '--d': '60ms' }}>
              BUILT FOR YOUR NEXT IDEA
            </p>

            <h2 className="display-h2 flagship-title" data-reveal style={{ '--d': '100ms' }}>
              把想法交给
              <br />
              <span className="amber-text">Sprightwork</span>。
            </h2>

            <p className="flagship-lede" data-reveal style={{ '--d': '160ms' }}>
              会思考，也会动手的桌面 AI Agent。说清你想要的结果，它会拆解计划、调用工具、推进执行，并在交付前核验每一步。
            </p>

            <ul className="flagship-points" data-reveal style={{ '--d': '220ms' }}>
              <li>
                <span className="mono">01</span>
                <div>
                  <strong>目标驱动</strong>
                  <p>描述结果，而不是操作步骤。</p>
                </div>
              </li>
              <li>
                <span className="mono">02</span>
                <div>
                  <strong>工具在手</strong>
                  <p>文件、终端、浏览器与 API，按需调度。</p>
                </div>
              </li>
              <li>
                <span className="mono">03</span>
                <div>
                  <strong>本地优先</strong>
                  <p>数据与密钥留在本机，关键操作由你确认。</p>
                </div>
              </li>
            </ul>

            <div className="flagship-meta" data-reveal style={{ '--d': '280ms' }}>
              <div className="platform-chips" aria-label="支持平台">
                <span>Windows</span>
                <span>macOS</span>
                <span>Linux</span>
              </div>
              <span className="mono flagship-note">DESKTOP FIRST / LOCAL-FIRST / BYOK</span>
            </div>

            <div className="flagship-actions" data-reveal style={{ '--d': '330ms' }}>
              <a className="btn btn-amber btn-lg" href="./sprightwork.html">
                <span>探索 Sprightwork</span>
                <ArrowUpRight />
              </a>
              <a className="btn btn-ghost-light btn-lg" href="./sprightwork.html#workspace">
                <span>查看工作方式</span>
                <ArrowRight />
              </a>
            </div>
          </div>

          <div className="flagship-visual" data-reveal style={{ '--d': '180ms' }}>
            <AgentWindowPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

function IndexSection() {
  return (
    <section className="section section-index" id="index">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">03 / SYSTEM INDEX</span>
          <span className="overline overline-end">ONE STUDIO, ONE LIVING SYSTEM</span>
        </div>

        <div className="index-head">
          <h2 className="display-h2" data-reveal>
            系统索引<span className="amber-text">/</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            一个旗舰产品，背后是一套彼此咬合的系统。点击任意一项，进入 Sprightwork 的能力矩阵。
          </p>
        </div>

        <div className="index-list">
          {SYSTEM_INDEX.map((item, i) => (
            <a
              className="index-row"
              href={item.href}
              key={item.no}
              data-reveal
              style={{ '--d': `${i * 55}ms` }}
            >
              <span className="index-no mono">[ {item.no} ]</span>
              <div className="index-name">
                <strong>{item.title}</strong>
                <span className="mono">{item.en}</span>
              </div>
              <p className="index-desc">{item.desc}</p>
              <span className="index-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </a>
          ))}
        </div>

        <div className="index-next" data-reveal>
          <div>
            <span className="mono overline">THE NEXT IDEA IS YOURS.</span>
            <p className="display-en index-next-title">
              BUILD WHAT&apos;S <span className="amber-text">NEXT.</span>
            </p>
          </div>
          <a className="btn btn-dark btn-lg" href="./sprightwork.html">
            <span>了解 Sprightwork</span>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="section section-principles" id="principles">
      <StarCanvas className="principles-stars" density={0.00007} maxStars={100} speed={0.7} />
      <div className="principles-glow" aria-hidden="true" />

      <div className="container">
        <div className="section-top section-top-dark" data-reveal>
          <span className="overline">04 / PRINCIPLES</span>
          <span className="overline overline-end">WHAT WE BELIEVE</span>
        </div>

        <div className="principles-head">
          <h2 className="display-h2" data-reveal>
            热爱是起点，
            <br />
            认真是日常<span className="amber-text">。</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            三条原则，决定了我们如何选题、写代码、打磨每一个细节。
          </p>
        </div>

        <div className="principles-grid">
          {PRINCIPLES.map((p, i) => (
            <article className="principle" key={p.no} data-reveal style={{ '--d': `${i * 100}ms` }}>
              <div className="principle-top">
                <span className="principle-no mono">{p.no} /</span>
                <span className="principle-en mono">{p.en}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="section section-team" id="team">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">05 / THE CREW</span>
          <span className="overline overline-end">SMALL TEAM, SERIOUS CODE</span>
        </div>

        <div className="team-head">
          <h2 className="display-h2" data-reveal>
            幕后的人<span className="amber-text">/</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            小团队，大专注。这里的每个人都在写代码，也都对作品负责。
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((m, i) => (
            <article className="team-card" key={m.id} data-reveal style={{ '--d': `${i * 110}ms` }}>
              <div className="team-avatar-wrap">
                <img
                  className="team-avatar"
                  src={m.avatar}
                  alt={`${m.name} 头像`}
                  loading="lazy"
                  width="320"
                  height="320"
                />
                <span className="team-no mono">[ {m.no} ]</span>
              </div>
              <div className="team-info">
                <div className="team-name-row">
                  <h3 className="team-name">{m.name}</h3>
                  <span className="mono team-en">{m.en}</span>
                </div>
                <p className="mono team-role">
                  {m.role} / {m.roleEn}
                </p>
                <p className="team-bio">{m.bio}</p>
                <ul className="team-focus" aria-label="负责方向">
                  {m.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="contact-lines" aria-hidden="true" />
      <div className="container">
        <div className="section-top section-top-dark" data-reveal>
          <span className="overline">06 / NEXT</span>
          <span className="overline overline-end">OPEN FOR COLLABORATION</span>
        </div>

        <div className="contact-main">
          <div data-reveal>
            <span className="mono contact-kicker">THE NEXT IDEA IS YOURS.</span>
            <h2 className="contact-title">
              LET&apos;S BUILD
              <br />
              WHAT&apos;S NEXT<span className="contact-dot">.</span>
            </h2>
          </div>

          <div className="contact-side" data-reveal style={{ '--d': '120ms' }}>
            <p>
              有一个想做的产品？或者想第一批体验 Sprightwork？我们正在寻找同样相信「软件可以有生命力」的人。从一次对话开始，让想法开始运转。
            </p>
            <div className="contact-actions">
              <a className="btn btn-amber btn-lg" href="./sprightwork.html">
                <span>探索 Sprightwork</span>
                <ArrowUpRight />
              </a>
              <a
                className="btn btn-ghost-light btn-lg"
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
                <span>在 GitHub 关注我们</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
            <p className="mono contact-fine">
              LIVELINESS-STUDIO / MAKE SOFTWARE ALIVE / EST. IN THE ORBIT
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal();

  return (
    <div className="site page-home">
      <Preloader word="LIVELINESS" sub="STUDIO" meta="LOADING THE OBSERVATORY" />
      <Header page="home" />
      <main>
        <Hero />
        <Ticker items={TICKER_ITEMS} speed={36} />
        <StudioSection />
        <FlagshipSection />
        <IndexSection />
        <PrinciplesSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer page="home" />
    </div>
  );
}
