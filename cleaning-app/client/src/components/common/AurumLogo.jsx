export default function AurumLogo({ className = '', dark = false }) {
  const primary = dark ? '#FFFFFF' : '#0F2A54';
  const accent = dark ? '#FACC15' : '#EAB308';
  const taglineColor = dark ? 'text-slate-200' : 'text-slate-500';

  return (
    <div className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="54"
        height="44"
        viewBox="0 0 68 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        {/* Chimney */}
        <path
          d="M17 18V10.5H22.5V14.2"
          stroke={primary}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* House Roofline */}
        <path
          d="M8 25L33 8L58 25"
          stroke={primary}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner Roof Accent */}
        <path
          d="M14 25L33 12L52 25"
          stroke={primary}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.45"
        />
        {/* 4 Window Panes */}
        <rect x="27.5" y="19" width="4.5" height="4.5" rx="0.8" fill={primary} />
        <rect x="34" y="19" width="4.5" height="4.5" rx="0.8" fill={primary} />
        <rect x="27.5" y="25.5" width="4.5" height="4.5" rx="0.8" fill={primary} />
        <rect x="34" y="25.5" width="4.5" height="4.5" rx="0.8" fill={primary} />

        {/* Signature Golden Curved Swoosh */}
        <path
          d="M7 39.5C19 31.5 41 31.5 61 36.5C46 36 25 36.5 10.5 43.5C8.2 44.5 5.2 41.2 7 39.5Z"
          fill={accent}
          className="transition-all duration-300 group-hover:brightness-110"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="text-[22px] sm:text-[24px] font-extrabold tracking-tight">
          <span className={dark ? 'text-white' : 'text-[#0F2A54]'}>Clean</span>
          <span style={{ color: accent }}>Vista</span>
        </span>
        <span
          className={`mt-0.5 text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[0.18em] ${taglineColor}`}
        >
          CLEANER &bull; BRIGHTER &bull; HEALTHIER
        </span>
      </div>
    </div>
  );
}
