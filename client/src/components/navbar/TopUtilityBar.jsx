import { MapPin, ShoppingCart, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocationContext } from '../../context/LocationContext';

export default function TopUtilityBar() {
  const {
    selectedLocation,
    setIsLocationModalOpen,
    setIsLoginModalOpen,
    cartItems,
    setIsCartOpen,
  } = useLocationContext();

  return (
    <div className="bg-[#1A3A6E] text-white text-xs border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
        {/* Left: Change Location */}
        <button
          type="button"
          onClick={() => setIsLocationModalOpen(true)}
          className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#F2D61D] transition cursor-pointer"
        >
          <MapPin className="h-3.5 w-3.5 text-[#F2D61D]" />
          <span className="font-medium">Change Location</span>
          <span className="hidden md:inline text-slate-300">({selectedLocation.city})</span>
        </button>

        {/* Center: Utility Buttons & Links */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            to="/contact"
            className="rounded bg-[#F2D61D] px-2.5 py-1 font-extrabold uppercase tracking-wide text-[#1A3A6E] hover:bg-[#e5c70e] transition"
          >
            Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setIsLoginModalOpen(true)}
            className="rounded bg-white px-2.5 py-1 font-bold uppercase tracking-wide text-[#1A3A6E] hover:bg-slate-100 transition cursor-pointer"
          >
            Login Portal
          </button>

          <Link
            to="/about#story"
            className="hidden lg:inline-block text-slate-200 hover:text-[#F2D61D] transition"
          >
            Start a Franchise
          </Link>

          <Link
            to="/#testimonials"
            className="hidden sm:inline-block text-slate-200 hover:text-[#F2D61D] transition"
          >
            Reviews
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-1 text-slate-200 hover:text-[#F2D61D] transition cursor-pointer"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Cart</span>
            {cartItems.length > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F2D61D] px-1 text-[10px] font-bold text-[#1A3A6E]">
                {cartItems.length}
              </span>
            )}
          </button>

          {/* US & Canada Region Flags */}
          <div className="hidden md:flex items-center gap-1.5 pl-1 border-l border-white/20">
            <span
              title="United States"
              className="inline-flex h-4 w-6 items-center justify-center rounded-[2px] bg-blue-900 text-[9px] font-bold ring-1 ring-white/30"
            >
              US
            </span>
            <span
              title="Canada"
              className="inline-flex h-4 w-6 items-center justify-center rounded-[2px] bg-red-600 text-[9px] font-bold ring-1 ring-white/30"
            >
              CA
            </span>
          </div>
        </div>

        {/* Right: Social Media Icons */}
        <div className="hidden sm:flex items-center gap-2.5 text-slate-200">
          <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook" className="hover:text-[#F2D61D] transition">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="#web" onClick={(e) => e.preventDefault()} aria-label="North America Network" className="hover:text-[#F2D61D] transition">
            <Globe className="h-3.5 w-3.5" />
          </a>
          <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube" className="hover:text-[#F2D61D] transition">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
            </svg>
          </a>
          <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" className="hover:text-[#F2D61D] transition">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="hover:text-[#F2D61D] transition">
            <svg className="h-3.5 w-3.5 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
