import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Home as HomeIcon,
  Menu,
  Phone,
  Siren,
  X,
} from 'lucide-react';
import AurumLogo from '../common/AurumLogo';
import { useLocationContext } from '../../context/LocationContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    dropdown: [
      { label: 'Company Overview', to: '/about' },
      { label: 'Our Story & Mission', to: '/about#story' },
      { label: 'Why Choose CleanVista', to: '/about#why-us' },
      { label: 'Meet Our Team', to: '/about#team' },
    ],
  },
  {
    label: 'Residential',
    to: '/services#residential',
    dropdown: [
      { label: 'Residential Cleaning', to: '/services#residential' },
      { label: 'Window Cleaning', to: '/services#window' },
      { label: 'Gutter Cleaning', to: '/services#gutter' },
      { label: 'Pressure Washing', to: '/services#pressure-washing' },
    ],
  },
  {
    label: 'Commercial',
    to: '/services#commercial',
    dropdown: [
      { label: 'Commercial Cleaning', to: '/services#commercial' },
      { label: 'High-Rise Window Care', to: '/services#window' },
      { label: 'Exterior Pressure Wash', to: '/services#pressure-washing' },
      { label: 'Request Commercial Bid', to: '/contact' },
    ],
  },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export default function MainNavbar() {
  const { selectedLocation } = useLocationContext();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-slate-100/95 via-slate-50/85 to-transparent backdrop-blur-[2px] px-3 sm:px-6 lg:px-8 pt-2.5 pb-1">
      <div className="mx-auto max-w-[1340px]">
        {/* Floating White Pill Navbar */}
        <div
          className={`relative flex w-full items-center justify-between gap-2 xl:gap-3 rounded-full bg-white px-3 py-2 sm:px-4 xl:px-6 transition-all duration-300 border ${
            scrolled
              ? 'shadow-[0_14px_40px_-8px_rgba(6,26,61,0.22)] border-slate-200/90'
              : 'shadow-[0_10px_32px_-6px_rgba(6,26,61,0.14)] border-slate-200/70'
          }`}
        >
          {/* Left: CleanVista Logo + Vertical Divider */}
          <div className="flex items-center gap-2.5 xl:gap-4 shrink-0">
            <Link to="/" aria-label="CleanVista Cleaning Services Home" className="shrink-0">
              <AurumLogo />
            </Link>
            <span className="hidden 2xl:block h-8 w-px bg-slate-200" />
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown);
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.to.split('#')[0];

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
                >
                  <NavLink
                    to={item.to}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3.5 py-1.5 xl:py-2 text-xs xl:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-[#FACC15] text-[#061A3D] shadow-sm'
                        : 'text-[#0F2A54] hover:bg-slate-100 hover:text-[#061A3D]'
                    }`}
                  >
                    {item.label === 'Home' && isActive && (
                      <HomeIcon className="h-3.5 w-3.5 shrink-0 fill-[#061A3D]/15" />
                    )}
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </NavLink>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {hasDropdown && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-2.5 w-56 z-50"
                      >
                        <div className="rounded-2xl border border-slate-200 bg-white py-2 shadow-xl">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-[#FACC15]/20 hover:text-[#061A3D] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: Phone Pill + Get a Free Quote Pill */}
          <div className="hidden md:flex items-center gap-1.5 xl:gap-2 shrink-0">
            <a
              href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, '')}`}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#071D42] px-3 xl:px-4 py-2 xl:py-2.5 text-xs xl:text-sm font-bold text-white whitespace-nowrap shadow-md transition-all duration-200 hover:bg-[#0F2F66] hover:shadow-lg"
            >
              <Phone className="h-3.5 w-3.5 text-[#FACC15] transition-transform duration-200 group-hover:rotate-12" />
              <span>{selectedLocation.phone}</span>
            </a>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-3 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-extrabold text-[#061A3D] whitespace-nowrap shadow-md transition-all duration-200 hover:bg-[#fde047] hover:shadow-lg"
            >
              <span>Get a Free Quote</span>
              <ChevronRight className="h-3.5 w-3.5 xl:h-4 xl:w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Quick Quote + Hamburger */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold text-[#061A3D] shadow-sm"
            >
              <span>Quote</span>
              <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden items-center justify-center rounded-full border border-slate-200 p-2 text-[#061A3D] hover:bg-slate-100 transition cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Tablet (md to lg) Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="hidden md:inline-flex lg:hidden items-center justify-center rounded-full border border-slate-200 p-2 text-[#061A3D] hover:bg-slate-100 transition cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Hanging Red 24/7 Emergency Service Tab (tucked below right side of navbar pill) */}
        <div className="hidden md:flex justify-end pr-6 lg:pr-10">
          <a
            href={`tel:${selectedLocation.emergency.replace(/[^0-9]/g, '')}`}
            className="group relative inline-flex items-center gap-2 rounded-b-2xl bg-gradient-to-r from-[#C81E2B] to-[#D92B2B] px-5 py-1.5 text-xs font-bold text-white shadow-md transition-all duration-200 hover:from-[#B01824] hover:to-[#C81E2B] hover:shadow-lg"
          >
            {/* Subtle golden left accent curve */}
            <span className="absolute -left-2 top-0 h-2.5 w-3 rounded-br-full border-r-2 border-b-2 border-[#FACC15]" aria-hidden="true" />
            <Siren className="h-3.5 w-3.5 text-white animate-pulse" />
            <span>24/7 Emergency Service</span>
          </a>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <AurumLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const hasDropdown = Boolean(item.dropdown);
                  const isExpanded = mobileExpanded === item.label;
                  return (
                    <div key={item.label} className="border-b border-slate-100 pb-1">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.to}
                          className="flex-1 py-2.5 px-2 text-base font-semibold text-[#061A3D]"
                        >
                          {item.label}
                        </Link>
                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="p-2 text-slate-500"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            />
                          </button>
                        )}
                      </div>
                      {hasDropdown && isExpanded && (
                        <div className="pl-4 pb-2 space-y-1">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              className="block py-1.5 px-2 text-sm text-slate-600 hover:text-[#061A3D]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <a
                  href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, '')}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#071D42] py-2.5 text-sm font-bold text-white"
                >
                  <Phone className="h-4 w-4 text-[#FACC15]" />
                  {selectedLocation.phone}
                </a>
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-1 rounded-full bg-[#FACC15] py-2.5 text-sm font-extrabold text-[#061A3D]"
                >
                  Get a Free Quote
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${selectedLocation.emergency.replace(/[^0-9]/g, '')}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C81E2B] py-2 text-xs font-bold text-white"
                >
                  <Siren className="h-3.5 w-3.5" />
                  24/7 Emergency Service
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
