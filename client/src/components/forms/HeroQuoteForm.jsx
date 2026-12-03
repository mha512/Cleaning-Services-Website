import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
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
    <div className="w-full max-w-[380px] rounded-md bg-[#F2D61D]/95 p-6 shadow-2xl backdrop-blur-sm border border-yellow-300/60">
      <h2 className="text-center text-2xl font-extrabold tracking-wide text-[#1A3A6E] mb-4">
        GET A FREE QUOTE
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          aria-label="Full Name"
          className="w-full rounded bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-inner outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-[#1A3A6E] transition"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          aria-label="Email Address"
          className="w-full rounded bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-inner outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-[#1A3A6E] transition"
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          aria-label="Phone Number"
          className="w-full rounded bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-inner outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-[#1A3A6E] transition"
        />

        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Message (e.g., Home size, Window or Pressure Washing needs)"
          aria-label="Project details"
          className="w-full resize-none rounded bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-inner outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-[#1A3A6E] transition"
        />

        {/* Clean verification & consent box */}
        <label className="flex items-center justify-between rounded bg-white/95 px-3 py-2.5 text-xs text-slate-700 shadow-sm ring-1 ring-black/10 cursor-pointer">
          <span className="flex items-center gap-2.5">
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-[#1A3A6E] focus:ring-[#1A3A6E]"
            />
            <span className="font-medium text-slate-700">I agree to a free estimate</span>
          </span>
          <ShieldCheck className="h-5 w-5 text-[#1A3A6E] shrink-0" />
        </label>

        {status.type === 'error' && (
          <div className="flex items-start gap-2 rounded bg-red-600 px-3 py-2 text-xs font-medium text-white">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        {status.type === 'success' && (
          <div className="flex items-start gap-2 rounded bg-emerald-700 px-3 py-2 text-xs font-medium text-white">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            disabled={status.type === 'loading'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-[#1A3A6E] px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#102549] active:scale-[0.99] transition disabled:opacity-60 cursor-pointer"
          >
            {status.type === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              'GET MY QUOTE'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
