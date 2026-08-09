interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function Logo({ variant = 'dark', size = 'md', onClick }: LogoProps) {
  const sizes = {
    sm: { icon: 28, text: 'text-base', gap: 'gap-2' },
    md: { icon: 34, text: 'text-lg', gap: 'gap-2.5' },
    lg: { icon: 42, text: 'text-2xl', gap: 'gap-3' },
  };
  const s = sizes[size];

  const iconColor = variant === 'dark' ? '#ffffff' : '#1a1a1a';
  const textPrimary = variant === 'dark' ? '#ffffff' : '#111111';
  const textAccent = '#f59e0b';

  return (
    <button
      onClick={onClick}
      className={`flex items-center ${s.gap} group cursor-pointer bg-transparent border-none p-0`}
      style={{ lineHeight: 1 }}
    >
      {/* Icon Mark */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform group-hover:scale-105"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="logoGradHover" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        {/* Background rounded square */}
        <rect width="40" height="40" rx="10" fill="url(#logoGrad)" />
        {/* Document body */}
        <rect x="9" y="8" width="16" height="20" rx="2" fill={iconColor} fillOpacity="0.15" />
        {/* Left accent bar */}
        <rect x="9" y="8" width="4" height="20" rx="2" fill={iconColor} fillOpacity="0.9" />
        {/* Resume lines */}
        <rect x="15" y="12" width="9" height="1.5" rx="0.75" fill={iconColor} fillOpacity="0.85" />
        <rect x="15" y="16" width="7" height="1.5" rx="0.75" fill={iconColor} fillOpacity="0.65" />
        <rect x="15" y="20" width="8" height="1.5" rx="0.75" fill={iconColor} fillOpacity="0.65" />
        <rect x="15" y="24" width="5" height="1.5" rx="0.75" fill={iconColor} fillOpacity="0.45" />
        {/* Spark / star dot */}
        <circle cx="29" cy="28" r="5" fill={iconColor} fillOpacity="0.18" />
        <path
          d="M29 24.5 L29.6 27.4 L32.5 28 L29.6 28.6 L29 31.5 L28.4 28.6 L25.5 28 L28.4 27.4 Z"
          fill={iconColor}
          fillOpacity="0.95"
        />
      </svg>

      {/* Wordmark */}
      <span className={`${s.text} font-bold tracking-tight transition-opacity group-hover:opacity-80 select-none`}>
        <span style={{ color: textPrimary }}>Resume</span>
        <span style={{ color: textAccent }}> Studio</span>
      </span>
    </button>
  );
}
