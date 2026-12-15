export function BrandMark({ size = 38, className = '' }) {
  return (
    <svg
      className={`brand-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="38" height="38" fill="#5cd6ff" />
      <path
        d="M20 5.5c1.2 7.2 4.5 11.3 14 14.5-9.5 3.2-12.8 7.3-14 14.5-1.2-7.2-4.5-11.3-14-14.5 9.5-3.2 12.8-7.3 14-14.5Z"
        fill="#060a13"
      />
      <circle cx="31.2" cy="8.8" r="2.4" fill="#060a13" />
    </svg>
  );
}

export default function Brand({ href = './index.html', className = '' }) {
  return (
    <a className={`brand ${className}`} href={href} aria-label="Liveliness-Studio 首页">
      <BrandMark />
      <span className="brand-type">
        <span className="brand-name">LIVELINESS</span>
        <span className="brand-sub">
          <span className="brand-slash">/</span> STUDIO
        </span>
      </span>
    </a>
  );
}
