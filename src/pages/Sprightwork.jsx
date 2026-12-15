import { useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Preloader from '../components/Preloader.jsx';
import StarCanvas from '../components/StarCanvas.jsx';
import Ticker from '../components/Ticker.jsx';
import AgentDemo from '../components/AgentDemo.jsx';
import ProductHeroVisual from '../components/ProductHeroVisual.jsx';
import useReveal from '../hooks/useReveal.js';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CAPABILITY_ICONS,
  GitHubIcon,
  SparkIcon,
} from '../components/Icons.jsx';
import {
  CAPABILITIES,
  EXECUTION_LOOP,
  PLATFORM_STATUS,
  SITE,
} from '../data/site.js';

const TICKER_ITEMS = [
  'THINK IT',
  'PLAN IT',
  'ACT ON IT',
  'DELIVER IT',
  'SPRIGHTWORK',
  'AI AGENT',
];

const WHY_CARDS = [
  {
    no: '01',
    icon: SparkIcon,
    title: '目标，而不是提示词',
    desc: '你不需要研究怎样把指令写得滴水不漏。描述你想完成的事、给一份参考，Sprightwork 负责把意图变成清晰的行动计划。',
    tag: 'INTENT → OUTCOME',
  },
  {
    no: '02',
    icon: SparkIcon,
    title: '行动，而不是回答',
    desc: '它能读取文件、运行命令、检索网页、调用 API，把「应该这样做」变成「已经做好了」。结果是一个看得见、摸得着的交付物。',
    tag: 'ANSWER → ARTIFACT',
  },
  {
    no: '03',
    icon: SparkIcon,
    title: '掌控，而不是黑盒',
    desc: '敏感操作先向你确认，每一步调用都留有记录，进度随时可见，任务可以暂停和接管。自动化不该以失去掌控感为代价。',
    tag: 'AUTOMATION → AGENCY',
  },
];

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function ProductHero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section className="product-hero" id="top" aria-label="Sprightwork 产品介绍">
      <div className="product-hero-bg" aria-hidden="true">
        <div className="hero-fallback is-product" />
        <video
          className={`hero-video product-video${videoReady ? ' is-ready' : ''}`}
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
        <StarCanvas className="product-hero-stars" density={0.0001} maxStars={100} speed={0.8} />
        <div className="product-hero-overlay" />
        <div className="product-hero-glow" />
        <div className="hero-grain" />
      </div>

      <div className="container product-hero-inner">
        <div className="product-hero-copy">
          <div className="hero-tag reveal-on-load" style={{ '--d': '60ms' }}>
            <span className="tag-square" />
            <span className="mono">[ SX-001 ] / AI AGENT SYSTEM</span>
          </div>

          <h1 className="product-title" aria-label="Sprightwork">
            <span className="product-title-line reveal-on-load" style={{ '--d': '160ms' }}>
              SPRIGHT
            </span>
            <span className="product-title-line reveal-on-load" style={{ '--d': '260ms' }}>
              WORK<span className="amber-text">/</span>
            </span>
          </h1>

          <p className="product-cn-name reveal-on-load" style={{ '--d': '380ms' }}>
            会思考，也会动手的桌面 AI Agent。
          </p>

          <p className="product-lede reveal-on-load" style={{ '--d': '440ms' }}>
            Sprightwork 把目标、工具与记忆放进同一个窗口。你只需要说清想要的结果，它会拆解计划、调用工具、动手执行，并在交付前核验每一步。
          </p>

          <div className="product-actions reveal-on-load" style={{ '--d': '520ms' }}>
            <a className="btn btn-amber btn-lg" href="#access">
              <span>获取 Sprightwork</span>
              <ArrowUpRight />
            </a>
            <a className="btn btn-ghost-light btn-lg" href="#workspace">
              <span>看它完成一次任务</span>
              <ArrowDown />
            </a>
          </div>

          <div className="product-chips reveal-on-load" style={{ '--d': '600ms' }}>
            <div className="platform-chips" aria-label="支持平台">
              <span>Windows</span>
              <span>macOS</span>
              <span>Linux</span>
            </div>
            <span className="mono product-chips-note">DESKTOP FIRST / LOCAL-FIRST / BYOK</span>
          </div>
        </div>

        <div className="product-hero-visual reveal-on-load" style={{ '--d': '420ms' }}>
          <ProductHeroVisual />
        </div>
      </div>

      <div className="container product-hero-foot">
        <span className="mono">SX / FIELD STUDY — 001</span>
        <span className="mono product-hero-cue">
          SCROLL TO SEE IT THINK <ArrowDown size={13} />
        </span>
        <span className="mono product-hero-build">SPRIGHTWORK / PREVIEW BUILD</span>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="section section-why" id="why">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">01 / WHY SPRIGHTWORK</span>
          <span className="overline overline-end">BEYOND THE CHAT BOX</span>
        </div>

        <div className="why-intro">
          <h2 className="display-h2" data-reveal>
            不是又一个
            <br />
            聊天框<span className="amber-text">。</span>
          </h2>
          <div className="why-copy" data-reveal style={{ '--d': '120ms' }}>
            <p className="why-lead">聊天机器人给你一段回答，Sprightwork 给你一个完成的结果。</p>
            <p>
              它是一个目标驱动的桌面 Agent 工作台：理解你的意图，拆解任务，选择合适的工具动手执行，遇到反馈就调整，最后把成果整理成可以直接使用的东西。
            </p>
            <p className="mono why-sign">— THE SPRIGHTWORK MANIFESTO</p>
          </div>
        </div>

        <div className="why-pillars">
          {WHY_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <article className="why-card" key={card.no} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <div className="why-card-top">
                  <span className="why-no mono">{card.no} /</span>
                  <span className="why-icon">
                    <Icon size={24} />
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <span className="mono why-tag">{card.tag}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WorkspaceSection() {
  return (
    <section className="section section-workspace" id="workspace">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">02 / WORKSPACE</span>
          <span className="overline overline-end">TRY A LIVE SESSION</span>
        </div>

        <div className="workspace-head">
          <h2 className="display-h2" data-reveal>
            把任务交给它，
            <br />
            然后看着它完成<span className="amber-text">。</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            选一个任务，点击「交给 Sprightwork」。这是一个运行在浏览器里的交互演示，真实呈现规划、工具调用、校验与交付的完整节奏。
          </p>
        </div>

        <AgentDemo />
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="section section-capabilities" id="capabilities">
      <StarCanvas className="caps-stars" density={0.00007} maxStars={90} speed={0.7} />
      <div className="caps-glow" aria-hidden="true" />

      <div className="container">
        <div className="section-top section-top-dark" data-reveal>
          <span className="overline">03 / CAPABILITY MATRIX</span>
          <span className="overline overline-end">SIX LAYERS, ONE AGENT</span>
        </div>

        <div className="caps-head">
          <h2 className="display-h2" data-reveal>
            六层能力，
            <br />
            一个完整的行动闭环<span className="amber-text">。</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            不是功能的堆叠，而是围绕「把事做完」组织的六层系统。每一层都可以独立工作，也彼此咬合。
          </p>
        </div>

        <div className="caps-grid">
          {CAPABILITIES.map((cap, i) => {
            const Icon = CAPABILITY_ICONS[cap.key];
            return (
              <article
                className="cap-card"
                key={cap.key}
                data-reveal
                style={{ '--d': `${(i % 3) * 80}ms` }}
              >
                <div className="cap-top">
                  <span className="cap-no mono">{cap.no}</span>
                  <span className="cap-icon">
                    <Icon size={24} />
                  </span>
                </div>
                <span className="mono cap-en">{cap.en}</span>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
                <div className="cap-tags">
                  {cap.tags.map((tag) => (
                    <span className="mono" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="caps-strip mono" data-reveal>
          <span>
            <i /> MCP READY
          </span>
          <span>
            <i /> LOCAL-FIRST
          </span>
          <span>
            <i /> BRING YOUR OWN KEY
          </span>
          <span>
            <i /> HUMAN-IN-THE-LOOP
          </span>
          <span>
            <i /> SKILLS AS CODE
          </span>
        </div>
      </div>
    </section>
  );
}

function LoopSection() {
  return (
    <section className="section section-loop" id="loop">
      <div className="container">
        <div className="section-top" data-reveal>
          <span className="overline">04 / EXECUTION LOOP</span>
          <span className="overline overline-end">FROM INTENT TO OUTCOME</span>
        </div>

        <div className="loop-head">
          <h2 className="display-h2" data-reveal>
            从一句话，
            <br />
            到一件完成的事<span className="amber-text">。</span>
          </h2>
          <p data-reveal style={{ '--d': '100ms' }}>
            每一次任务都沿着同一条清晰的节奏推进。你始终看得见它在想什么、做什么，以及为什么这样做。
          </p>
        </div>

        <div className="loop-grid">
          {EXECUTION_LOOP.map((step, i) => (
            <article className="loop-step" key={step.no} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <div className="loop-step-top">
                <span className="loop-no display-en">{step.no}</span>
                <span className="loop-en mono">{step.en}</span>
              </div>
              <div className="loop-rail" aria-hidden="true">
                <span className="loop-dot" />
                <span className="loop-line" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="loop-note" data-reveal>
          <span className="loop-note-icon" aria-hidden="true">
            ↻
          </span>
          <p className="mono">
            如果校验不通过，Sprightwork 会带着反馈回到计划，而不是把问题原封不动地交还给你。
          </p>
        </div>
      </div>
    </section>
  );
}

function AccessSection() {
  return (
    <section className="section section-access" id="access">
      <StarCanvas className="access-stars" density={0.00009} maxStars={120} speed={0.8} />
      <div className="access-glow" aria-hidden="true" />

      <div className="container">
        <div className="section-top section-top-dark" data-reveal>
          <span className="overline">05 / GET SPRIGHTWORK</span>
          <span className="overline overline-end">READY WHEN YOU ARE</span>
        </div>

        <div className="access-grid">
          <div className="access-copy">
            <p className="mono access-kicker" data-reveal>
              YOUR NEXT TASK IS WAITING.
            </p>
            <h2 className="display-en access-title" data-reveal style={{ '--d': '80ms' }}>
              READY
              <br />
              WHEN YOU
              <br />
              ARE<span className="amber-text">.</span>
            </h2>
          </div>

          <div className="access-side" data-reveal style={{ '--d': '160ms' }}>
            <p className="access-lede">
              Sprightwork 正在积极构建中。首批桌面端将面向 Windows 与 macOS 开放内测，Linux 版本随后到来。发布节奏与内测消息会第一时间在 GitHub 组织公布。
            </p>

            <div className="access-platforms">
              {PLATFORM_STATUS.map((p) => (
                <div className="access-platform" key={p.name}>
                  <span className="mono access-platform-en">{p.en}</span>
                  <strong>{p.name}</strong>
                  <em className="mono">
                    <i className={`status-dot${p.status.includes('后续') ? ' is-planned' : ''}`} />
                    {p.status}
                  </em>
                </div>
              ))}
            </div>

            <div className="access-actions">
              <a
                className="btn btn-amber btn-lg"
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
                <span>在 GitHub 关注发布进度</span>
                <ArrowUpRight />
              </a>
              <a className="btn btn-ghost-light btn-lg" href="#workspace">
                <span>再体验一次演示</span>
                <ArrowUp />
              </a>
            </div>

            <p className="mono access-fine">
              NO WAITLIST SPAM · 发布消息仅通过 GitHub 组织公布 · 当前页面为产品预览
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Sprightwork() {
  useReveal();

  return (
    <div className="site page-product">
      <Preloader word="SPRIGHTWORK" sub="AGENT" meta="BOOTING THE AGENT CORE" />
      <ScrollProgress />
      <Header page="sprightwork" />
      <main>
        <ProductHero />
        <Ticker items={TICKER_ITEMS} speed={34} />
        <WhySection />
        <WorkspaceSection />
        <CapabilitiesSection />
        <LoopSection />
        <AccessSection />
      </main>
      <Footer page="sprightwork" />
    </div>
  );
}
