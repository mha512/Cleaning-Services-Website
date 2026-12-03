import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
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
      { label: 'Why Choose Aurum', to: '/about#why-us' },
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
    <header
      className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md border-b border-slate-200/80' : 'border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" aria-label="Aurum Cleaning Services Home" className="shrink-0">
          <AurumLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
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
                  className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors relative ${
                    isActive ? 'text-[#1A3A6E]' : 'text-slate-700 hover:text-[#1A3A6E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-[#F2D61D]" />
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
                      className="absolute left-0 top-full pt-1.5 w-56 z-50"
                    >
                      <div className="rounded-lg border border-slate-200 bg-white py-2 shadow-xl">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-[#1A3A6E]/5 hover:text-[#1A3A6E] transition-colors"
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

        {/* Right: Phone & 24/7 Emergency Service Block (matching reference) */}
        <div className="hidden md:flex flex-col items-end shrink-0">
          <a
            href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, '')}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1A3A6E] px-3.5 py-1.5 text-sm font-bold text-white shadow-sm hover:bg-[#102549] transition"
          >
            <Phone className="h-3.5 w-3.5 text-[#F2D61D]" />
            <span>{selectedLocation.phone}</span>
          </a>
          <div className="mt-1 flex flex-col items-end">
            <span className="text-[11px] font-semibold text-[#1A3A6E] leading-tight">
              24/7 Emergency Service
            </span>
            <a
              href={`tel:${selectedLocation.emergency.replace(/[^0-9]/g, '')}`}
              className="mt-0.5 rounded bg-[#D92B2B] px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-white shadow-sm hover:bg-red-700 transition"
            >
              {selectedLocation.emergency}
            </a>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-[#1A3A6E] hover:bg-slate-100 transition cursor-pointer"
        >
          <Menu className="h-6 w-6" />
        </button>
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
                          className="flex-1 py-2.5 px-2 text-base font-semibold text-[#1A3A6E]"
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
                              className="block py-1.5 px-2 text-sm text-slate-600 hover:text-[#1A3A6E]"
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
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A3A6E] py-2.5 text-sm font-bold text-white"
                >
                  <Phone className="h-4 w-4 text-[#F2D61D]" />
                  {selectedLocation.phone}
                </a>
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center rounded-lg bg-[#F2D61D] py-2.5 text-sm font-extrabold text-[#1A3A6E]"
                >
                  GET A FREE QUOTE
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
