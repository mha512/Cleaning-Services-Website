import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import AurumLogo from '../common/AurumLogo';
import { useLocationContext } from '../../context/LocationContext';

export default function Footer() {
  const { selectedLocation } = useLocationContext();

  return (
    <footer className="bg-[#102549] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <AurumLogo dark />
            <p className="text-sm leading-relaxed text-slate-300">
              North America’s trusted partner for residential, commercial, window, gutter, and
              pressure washing services. Insured, bonded, and backed by our 100% Sparkling Guarantee.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-[#F2D61D]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>$5M Insured · Eco-Safe Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F2D61D] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F2D61D] transition">
                  All Cleaning Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F2D61D] transition">
                  About Aurum
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F2D61D] transition">
                  Get a Free Quote
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-[#F2D61D] transition">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services#residential" className="hover:text-[#F2D61D] transition">
                  Residential Cleaning
                </Link>
              </li>
              <li>
                <Link to="/services#commercial" className="hover:text-[#F2D61D] transition">
                  Commercial &amp; Office Cleaning
                </Link>
              </li>
              <li>
                <Link to="/services#window" className="hover:text-[#F2D61D] transition">
                  Window Cleaning
                </Link>
              </li>
              <li>
                <Link to="/services#gutter" className="hover:text-[#F2D61D] transition">
                  Gutter Cleaning &amp; Flushing
                </Link>
              </li>
              <li>
                <Link to="/services#pressure-washing" className="hover:text-[#F2D61D] transition">
                  Pressure Washing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Dispatch */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Dispatch &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="h-4 w-4 text-[#F2D61D] shrink-0 mt-0.5" />
              <span>Active Hub: {selectedLocation.city} ({selectedLocation.region})</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 text-[#F2D61D] shrink-0" />
              <a href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, '')}`} className="hover:text-white">
                {selectedLocation.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 text-[#F2D61D] shrink-0" />
              <a href="mailto:quotes@aurumclean.com" className="hover:text-white">
                quotes@aurumclean.com
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Clock className="h-4 w-4 text-[#F2D61D] shrink-0" />
              <span>Mon–Sat 7:00 AM – 8:00 PM · 24/7 Emergency</span>
            </div>

            <Link
              to="/contact"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#F2D61D] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1A3A6E] hover:bg-[#e5c70e] transition"
            >
              Request Free Estimate
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Aurum Cleaning Services Inc. All rights reserved.</p>
          <p>Residential · Commercial · Window · Gutter · Pressure Washing</p>
        </div>
      </div>
    </footer>
  );
}
