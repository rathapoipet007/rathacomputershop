const base = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

export default function DeviceIcon({ name = 'laptop', size = 96 }) {
  const props = { ...base, width: size, height: size };

  switch (name) {
    case 'laptop':
      return (
        <svg {...props}>
          <rect x="14" y="12" width="36" height="25" rx="3" />
          <path d="M10 43h44l-4-6H14l-4 6Z" />
          <path d="M26 43h12" />
        </svg>
      );
    case 'desktop':
      return (
        <svg {...props}>
          <rect x="17" y="8" width="30" height="48" rx="4" />
          <path d="M25 18h14M25 25h14" />
          <circle cx="25" cy="44" r="1.6" />
          <circle cx="32" cy="44" r="1.6" />
          <path d="M43 14v5M43 24v1" />
        </svg>
      );
    case 'monitor':
      return (
        <svg {...props}>
          <rect x="8" y="10" width="48" height="32" rx="4" />
          <path d="M32 42v10" />
          <path d="M20 54h24" />
        </svg>
      );
    case 'gaming':
      return (
        <svg {...props}>
          <rect x="6" y="22" width="52" height="24" rx="12" />
          <path d="M18 34h8M22 30v8" />
          <circle cx="40" cy="31" r="2" />
          <circle cx="46" cy="37" r="2" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg {...props}>
          <rect x="6" y="19" width="52" height="28" rx="5" />
          <path d="M14 29h4M22 29h4M30 29h4M38 29h4M46 29h4" />
          <path d="M18 37h28" />
        </svg>
      );
    case 'mouse':
      return (
        <svg {...props}>
          <rect x="19" y="8" width="26" height="48" rx="13" />
          <path d="M32 8v16" />
          <path d="M19 24h26" />
          <path d="M32 15v4" />
        </svg>
      );
    case 'headset':
      return (
        <svg {...props}>
          <path d="M12 34v-3a20 20 0 0 1 40 0v3" />
          <rect x="7" y="32" width="11" height="19" rx="4" />
          <rect x="46" y="32" width="11" height="19" rx="4" />
          <path d="M24 57h8a6 6 0 0 0 6-6v-3" />
        </svg>
      );
    case 'gpu':
      return (
        <svg {...props}>
          <rect x="5" y="19" width="54" height="29" rx="4" />
          <circle cx="23" cy="33.5" r="8" />
          <path d="M23 29v9M18.5 33.5h9" />
          <path d="M43 28h8M43 34h8M43 40h8" />
          <path d="M12 48v7M52 48v7" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect x="18" y="18" width="28" height="28" rx="4" />
          <rect x="26" y="26" width="12" height="12" rx="2" />
          <path d="M24 8v10M32 8v10M40 8v10M24 46v10M32 46v10M40 46v10" />
          <path d="M8 24h10M8 32h10M8 40h10M46 24h10M46 32h10M46 40h10" />
        </svg>
      );
    case 'ssd':
      return (
        <svg {...props}>
          <rect x="10" y="17" width="44" height="30" rx="5" />
          <path d="M19 27h26M19 33h26M19 39h14" />
          <circle cx="47" cy="39" r="1.5" />
        </svg>
      );
    case 'grid':
    default:
      return (
        <svg {...props}>
          <rect x="9" y="9" width="19" height="19" rx="4" />
          <rect x="36" y="9" width="19" height="19" rx="4" />
          <rect x="9" y="36" width="19" height="19" rx="4" />
          <rect x="36" y="36" width="19" height="19" rx="4" />
        </svg>
      );
  }
}
