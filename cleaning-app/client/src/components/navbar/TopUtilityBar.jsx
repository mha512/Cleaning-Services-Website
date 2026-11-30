import { ChevronDown, ChevronRight, MapPin, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocationContext } from '../../context/LocationContext';

export default function TopUtilityBar() {
  const { selectedLocation, setIsLocationModalOpen } = useLocationContext();

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#061A3D] via-[#0B285A] to-[#061A3D] text-white text-xs border-b border-white/10">
      {/* Left Golden Corner Swoosh */}
      <svg
        className="pointer-events-none absolute left-0 top-0 h-full w-24 hidden sm:block"
        viewBox="0 0 100 40"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0C22 14 48 32 82 40H0V0Z" fill="#FACC15" opacity="0.92" />
        <path d="M0 0C16 14 38 30 68 40H0V0Z" fill="#061A3D" opacity="0.35" />
      </svg>

      {/* Right Golden Corner Swoosh */}
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-24 hidden sm:block"
        viewBox="0 0 100 40"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M100 0C78 14 52 32 18 40H100V0Z" fill="#FACC15" opacity="0.92" />
        <path d="M100 0C84 14 62 30 32 40H100V0Z" fill="#061A3D" opacity="0.35" />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 py-2 sm:px-8 lg:px-12">
        {/* Left: Special Offer Announcement */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
          <div className="inline-flex items-center gap-1 sm:gap-1.5 text-[#FACC15] font-bold">
            <Megaphone className="h-3.5 w-3.5 shrink-0 -rotate-12" />
            <span>Special Offer:</span>
          </div>

          <span className="hidden sm:inline-block h-3.5 w-px bg-white/25" />

          <p className="text-[11px] sm:text-xs text-slate-100">
            Get <span className="font-extrabold text-[#FACC15]">20% OFF</span> on First Service
            <span className="hidden md:inline">
              {' '}
              &ndash; <strong className="font-semibold text-white">Cleaner Space, Healthier Life!</strong>
            </span>
          </p>

          <Link
            to="/contact"
            aria-label="Claim 20% off special offer"
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[#061A3D] shadow transition-transform duration-200 hover:scale-110 hover:bg-[#fde047]"
          >
            <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </Link>
        </div>

        {/* Right: Change Location + Social Circles */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsLocationModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
            <span className="font-medium">
              Change Location{' '}
              <span className="hidden md:inline text-slate-300">({selectedLocation.city})</span>
            </span>
            <ChevronDown className="h-3 w-3 text-slate-300" />
          </button>

          <span className="hidden sm:inline-block h-3.5 w-px bg-white/25" />

          {/* Circular Outline Social Icons */}
          <div className="hidden sm:flex items-center gap-1.5">
            <a
              href="#facebook"
              onClick={(e) => e.preventDefault()}
              aria-label="Facebook"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-slate-200 transition-all duration-200 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#061A3D]"
            >
              <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#instagram"
              onClick={(e) => e.preventDefault()}
              aria-label="Instagram"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-slate-200 transition-all duration-200 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#061A3D]"
            >
              <svg className="h-3 w-3 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="#linkedin"
              onClick={(e) => e.preventDefault()}
              aria-label="LinkedIn"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-slate-200 transition-all duration-200 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#061A3D]"
            >
              <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="#youtube"
              onClick={(e) => e.preventDefault()}
              aria-label="YouTube"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-slate-200 transition-all duration-200 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#061A3D]"
            >
              <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
