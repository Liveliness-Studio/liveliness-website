const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export const ArrowUpRight = ({ size = 18, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const ArrowRight = ({ size = 18, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M4 12h16" />
    <path d="m14 6 6 6-6 6" />
  </svg>
);

export const ArrowDown = ({ size = 18, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M12 4v16" />
    <path d="m6 14 6 6 6-6" />
  </svg>
);

export const ArrowUp = ({ size = 18, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M12 20V4" />
    <path d="m6 10 6-6 6 6" />
  </svg>
);

export const MenuIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M4 8h16" />
    <path d="M4 16h16" />
  </svg>
);

export const CloseIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

export const PlusIcon = ({ size = 16, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

export const CheckIcon = ({ size = 16, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const PlayIcon = ({ size = 16, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}>
    <path d="M7 4.5v15l13-7.5-13-7.5Z" />
  </svg>
);

export const StopIcon = ({ size = 14, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}>
    <rect x="5" y="5" width="14" height="14" rx="1" />
  </svg>
);

export const SparkIcon = ({ size = 18, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 1.5c.8 6 3.4 9.2 10.5 10.5C15.4 13.3 12.8 16.5 12 22.5 11.2 16.5 8.6 13.3 1.5 12 8.6 10.7 11.2 7.5 12 1.5Z" />
  </svg>
);

export const TerminalIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <rect x="3" y="4" width="18" height="16" />
    <path d="m7 9 3 3-3 3" />
    <path d="M12.5 15H17" />
  </svg>
);

export const RouteIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <circle cx="6" cy="18" r="2.2" />
    <circle cx="18" cy="6" r="2.2" />
    <path d="M8.2 18H13a3.5 3.5 0 0 0 0-7H9.5a3.5 3.5 0 0 1 0-7h6.3" />
  </svg>
);

export const BrainIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M12 5.5a3 3 0 0 0-5.7-1.3A3.2 3.2 0 0 0 4 7.5a3.3 3.3 0 0 0-.6 5.2A3.4 3.4 0 0 0 5 18.6 3 3 0 0 0 12 20V5.5Z" />
    <path d="M12 5.5a3 3 0 0 1 5.7-1.3A3.2 3.2 0 0 1 20 7.5a3.3 3.3 0 0 1 .6 5.2A3.4 3.4 0 0 1 19 18.6 3 3 0 0 1 12 20" />
    <path d="M8.5 9.5h1.5M14 12h1.5M9 15h1.5" />
  </svg>
);

export const PuzzleIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M10 4.5a2 2 0 1 1 4 0V6h3.5v3.5h1.5a2 2 0 1 1 0 4h-1.5V17H14v1.5a2 2 0 1 1-4 0V17H6.5v-3.5H5a2 2 0 1 1 0-4h1.5V6H10V4.5Z" />
  </svg>
);

export const LayersIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z" />
    <path d="m3 12.2 9 4.8 9-4.8" />
    <path d="m3 16.6 9 4.8 9-4.8" />
  </svg>
);

export const ShieldIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M12 3 4.5 6v5.6c0 4.3 3 7.8 7.5 9.4 4.5-1.6 7.5-5.1 7.5-9.4V6L12 3Z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.5" />
  </svg>
);

export const BrowserIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <rect x="3" y="4" width="18" height="16" />
    <path d="M3 8.5h18" />
    <circle cx="6.2" cy="6.2" r=".4" fill="currentColor" />
    <circle cx="8.4" cy="6.2" r=".4" fill="currentColor" />
  </svg>
);

export const FileIcon = ({ size = 22, ...p }) => (
  <svg {...base} width={size} height={size} {...p}>
    <path d="M6 3h8l4 4v14H6V3Z" />
    <path d="M14 3v4h4" />
    <path d="M9 12h6M9 16h4" />
  </svg>
);

export const GitHubIcon = ({ size = 20, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export const CAPABILITY_ICONS = {
  planner: RouteIcon,
  toolbelt: TerminalIcon,
  memory: BrainIcon,
  skills: PuzzleIcon,
  router: LayersIcon,
  guardrails: ShieldIcon,
};
