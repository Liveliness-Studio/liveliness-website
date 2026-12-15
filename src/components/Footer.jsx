import Brand from './Brand.jsx';
import { ArrowUpRight, GitHubIcon } from './Icons.jsx';
import { SITE } from '../data/site.js';

const COLUMNS = {
  home: [
    {
      title: '探索',
      links: [
        { label: '主页', href: '#top' },
        { label: '关于工作室', href: '#studio' },
        { label: '系统索引', href: '#index' },
        { label: '工作室原则', href: '#principles' },
      ],
    },
    {
      title: '产品',
      links: [
        { label: 'Sprightwork 总览', href: './sprightwork.html' },
        { label: '交互演示', href: './sprightwork.html#workspace' },
        { label: '能力矩阵', href: './sprightwork.html#capabilities' },
        { label: '获取 Sprightwork', href: './sprightwork.html#access' },
      ],
    },
  ],
  sprightwork: [
    {
      title: '本页',
      links: [
        { label: '产品总览', href: '#top' },
        { label: '工作方式', href: '#workspace' },
        { label: '能力矩阵', href: '#capabilities' },
        { label: '获取 Sprightwork', href: '#access' },
      ],
    },
    {
      title: '工作室',
      links: [
        { label: '回到主页', href: './index.html' },
        { label: '关于工作室', href: './index.html#studio' },
        { label: '系统索引', href: './index.html#index' },
        { label: '工作室原则', href: './index.html#principles' },
      ],
    },
  ],
};

export default function Footer({ page = 'home' }) {
  const cols = COLUMNS[page] ?? COLUMNS.home;
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand href={page === 'home' ? '#top' : './index.html'} className="brand-footer" />
          <p>
            把好奇心做成软件。
            <br />
            一间专注于 AI Agent 与桌面体验的独立工作室。
          </p>
          <a className="footer-github" href={SITE.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={18} />
            <span>{SITE.githubLabel}</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="footer-cols">
          {cols.map((col) => (
            <div className="footer-col" key={col.title}>
              <h3 className="mono footer-col-title">{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer-col footer-col-contact">
            <h3 className="mono footer-col-title">联系 / CONNECT</h3>
            <ul>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  GitHub 组织 <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={`${SITE.github}/issues`} target="_blank" rel="noopener noreferrer">
                  反馈与建议 <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href="#top">回到顶部 ↑</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-credit" id="credit">
          <div className="footer-credit-label mono">
            <span className="credit-dot" />
            影像致谢 / FOOTAGE CREDIT
          </div>
          <p>
            网站首页背景影像资源引用自{' '}
            <a href={SITE.videoCredit} target="_blank" rel="noopener noreferrer">
              www.ysjf.com
            </a>
            （影视飓风），版权归原作者所有。The resources come from the{' '}
            <a href={SITE.videoCredit} target="_blank" rel="noopener noreferrer">
              www.ysjf.com
            </a>
            .
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="mono">© 2026 LIVELINESS-STUDIO</span>
        <span className="mono footer-motto">THINK. BUILD. ORBIT.</span>
        <span className="mono footer-built">BUILT WITH VITE · DEPLOYED ON GITHUB PAGES</span>
      </div>
    </footer>
  );
}
