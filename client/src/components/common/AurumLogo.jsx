export default function AurumLogo({ className = '', dark = false }) {
  const primary = dark ? '#FFFFFF' : '#1A3A6E';
  const accent = '#F2D61D';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="54"
        height="48"
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer rounded shield */}
        <rect
          x="2"
          y="3"
          width="60"
          height="50"
          rx="10"
          fill={dark ? '#102549' : '#FFFFFF'}
          stroke={primary}
          strokeWidth="2.5"
        />
        {/* Skyline buildings */}
        <rect x="13" y="11" width="10" height="22" rx="1.5" fill={primary} />
        <rect x="26" y="7" width="12" height="26" rx="1.5" fill={primary} />
        <rect x="41" y="14" width="10" height="19" rx="1.5" fill={primary} />
        {/* Building windows */}
        <rect x="16" y="15" width="4" height="3" fill={accent} />
        <rect x="29" y="11" width="6" height="3" fill={accent} />
        <rect x="29" y="17" width="6" height="3" fill={accent} />
        <rect x="44" y="18" width="4" height="3" fill={accent} />
        {/* Roofline sweep */}
        <path
          d="M9 32L32 21L55 32"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom banner */}
        <rect x="8" y="36" width="48" height="13" rx="3" fill={primary} />
        <text
          x="32"
          y="46"
          textAnchor="middle"
          fill={accent}
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="1.1"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          AURUM
        </text>
      </svg>
      <div className="hidden sm:flex flex-col leading-none">
        <span className={`text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#1A3A6E]'}`}>
          AURUM
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-widest ${dark ? 'text-[#F2D61D]' : 'text-slate-500'}`}>
          Cleaning Services
        </span>
      </div>
    </div>
  );
}
