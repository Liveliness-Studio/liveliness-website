export function BrandMark({ size = 38, className = '' }) {
  return (
    <img
      className={`brand-mark ${className}`}
      src="./icon-128.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      focusable="false"
    />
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
