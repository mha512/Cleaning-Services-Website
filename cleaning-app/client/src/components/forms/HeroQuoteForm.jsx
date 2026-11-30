import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { submitQuoteRequest } from '../../services/api';
import { useLocationContext } from '../../context/LocationContext';

export default function HeroQuoteForm({ defaultService = 'General Estimate', source = 'hero-form' }) {
  const { selectedLocation } = useLocationContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    agreed: true,
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }
    if (!formData.agreed) {
      setStatus({ type: 'error', message: 'Please confirm consent to receive your free quote.' });
      return;
    }

    setStatus({ type: 'loading', message: '' });
    try {
      const res = await submitQuoteRequest({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
        service: defaultService,
        location: selectedLocation.city,
        source,
      });

      setStatus({
        type: 'success',
        message: res.message || 'Quote request submitted! We will contact you shortly.',
      });
      setFormData({ name: '', email: '', phone: '', message: '', agreed: true });
    } catch (err) {
      const apiMsg =
        err.response?.data?.message ||
        'Unable to reach the server right now. Please call 1-800-555-0192 or try again.';
      setStatus({ type: 'error', message: apiMsg });
    }
  };

  return (
    <motion.div
      id="hero-quote-form"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-full sm:max-w-[390px] overflow-hidden rounded-[26px] bg-white shadow-[0_24px_60px_-12px_rgba(4,16,38,0.65)] ring-1 ring-white/40"
    >
      {/* Golden-Yellow Header Banner */}
      <div className="flex items-center gap-3.5 bg-gradient-to-r from-[#FACC15] to-[#F2D61D] px-6 py-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2447]/10 text-[#0B2447]">
          <Calculator className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <h2 className="text-lg font-extrabold tracking-tight text-[#0B2447]">
            Get a Free Quote
          </h2>
          <p className="text-xs font-medium text-[#0B2447]/80">
            Fill out the form and we&apos;ll get back to you!
          </p>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="space-y-3 p-5 sm:p-6" noValidate>
        {/* Name */}
        <div className="group relative">
          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2447]/60 transition-colors group-focus-within:text-[#0B2447]" />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            aria-label="Full Name"
            className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#0B2447] focus:bg-white focus:ring-2 focus:ring-[#0B2447]/15"
          />
        </div>

        {/* Email */}
        <div className="group relative">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2447]/60 transition-colors group-focus-within:text-[#0B2447]" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            aria-label="Email Address"
            className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#0B2447] focus:bg-white focus:ring-2 focus:ring-[#0B2447]/15"
          />
        </div>

        {/* Phone */}
        <div className="group relative">
          <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2447]/60 transition-colors group-focus-within:text-[#0B2447]" />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            aria-label="Phone Number"
            className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#0B2447] focus:bg-white focus:ring-2 focus:ring-[#0B2447]/15"
          />
        </div>

        {/* Message */}
        <div className="group relative">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#0B2447]/60 transition-colors group-focus-within:text-[#0B2447]" />
          <textarea
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Message (e.g., Home size, Window or Pressure Washing needs)"
            aria-label="Project details"
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#0B2447] focus:bg-white focus:ring-2 focus:ring-[#0B2447]/15"
          />
        </div>

        {/* Consent Checkbox */}
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 text-xs text-slate-700 transition-colors hover:bg-slate-100/80">
          <span className="flex items-center gap-2.5">
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 accent-[#0B2447] cursor-pointer"
            />
            <span className="font-medium text-slate-700">I agree to a free estimate</span>
          </span>
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#0B2447]/80" />
        </label>

        {status.type === 'error' && (
          <div className="flex items-start gap-2 rounded-xl bg-red-600 px-3.5 py-2.5 text-xs font-medium text-white">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        {status.type === 'success' && (
          <div className="flex items-start gap-2 rounded-xl bg-emerald-700 px-3.5 py-2.5 text-xs font-medium text-white">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={status.type === 'loading'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B2447] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#0B2447]/25 transition-all duration-200 hover:bg-[#14376B] hover:shadow-xl disabled:opacity-60"
        >
          {status.type === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Get My Quote
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}
