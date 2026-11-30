import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { submitQuoteRequest } from '../services/api';
import { useLocationContext } from '../context/LocationContext';
import { SERVICE_AREAS } from '../data/siteData';

const SERVICE_OPTIONS = [
  'Residential Cleaning',
  'Commercial Cleaning',
  'Window Cleaning',
  'Gutter Cleaning',
  'Pressure Washing',
  'General Estimate',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const { selectedLocation } = useLocationContext();

  const initialService = SERVICE_OPTIONS.includes(searchParams.get('service'))
    ? searchParams.get('service')
    : 'Residential Cleaning';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    address: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'Service address or postal/ZIP code is required.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please describe the cleaning service you need.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'loading', message: '' });
    try {
      const res = await submitQuoteRequest({
        ...formData,
        location: selectedLocation.city,
        source: 'contact-page',
      });
      setStatus({
        type: 'success',
        message:
          res.message ||
          'Thank you! Your quotation request has been saved and assigned to our local dispatch team.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Residential Cleaning',
        address: '',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Unable to submit right now. Please verify the backend server is running or call 1-800-555-0192.',
      });
    }
  };

  return (
    <div>
      {/* Contact Hero */}
      <section className="bg-[#1A3A6E] py-16 sm:py-20 text-white text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#F2D61D]">
            Fast, No-Obligation Estimates
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact Us &amp; Request a Free Quote
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg">
            Tell us about your home or commercial facility. Our estimators respond within 2 business
            hours.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white p-7 border border-slate-200 shadow-xs space-y-5">
                <h2 className="text-2xl font-extrabold text-[#1A3A6E]">Direct Dispatch Info</h2>
                <p className="text-sm text-slate-600">
                  Currently viewing regional hub: <strong>{selectedLocation.city}</strong>
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#1A3A6E]/10 p-2.5 text-[#1A3A6E]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Quotes &amp; Scheduling
                      </p>
                      <a
                        href={`tel:${selectedLocation.phone.replace(/[^0-9]/g, '')}`}
                        className="text-base font-bold text-[#1A3A6E] hover:underline"
                      >
                        {selectedLocation.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-red-100 p-2.5 text-[#D92B2B]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#D92B2B]">
                        24/7 Emergency Service
                      </p>
                      <a
                        href={`tel:${selectedLocation.emergency.replace(/[^0-9]/g, '')}`}
                        className="text-base font-extrabold text-[#D92B2B] hover:underline"
                      >
                        {selectedLocation.emergency}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#1A3A6E]/10 p-2.5 text-[#1A3A6E]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Email Estimates
                      </p>
                      <a
                        href="mailto:quotes@aurumclean.com"
                        className="text-base font-bold text-[#1A3A6E] hover:underline"
                      >
                        quotes@aurumclean.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-[#1A3A6E]/10 p-2.5 text-[#1A3A6E]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Service Hours
                      </p>
                      <p className="text-sm font-medium text-slate-700">
                        Mon–Sat: 7:00 AM – 8:00 PM · 24/7 Emergency Dispatch
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Locations */}
              <div className="rounded-2xl bg-[#1A3A6E] p-7 text-white shadow-sm">
                <div className="flex items-center gap-2 text-[#F2D61D] mb-3">
                  <MapPin className="h-5 w-5" />
                  <h3 className="text-lg font-bold">Regional Service Hubs</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {SERVICE_AREAS.map((area) => (
                    <li key={area.region} className="border-b border-white/10 pb-2 last:border-0 last:pb-0">
                      <span className="font-bold text-white">{area.region}:</span> {area.cities}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Quotation Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white p-7 sm:p-9 border border-slate-200 shadow-lg">
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#1A3A6E]">
                      Free Quotation Form
                    </h2>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Complete the form below for an itemized, transparent quote.
                    </p>
                  </div>
                  <ShieldCheck className="h-8 w-8 text-[#1A3A6E] shrink-0 hidden sm:block" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                          errors.name
                            ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20'
                        }`}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                          errors.email
                            ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20'
                        }`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 234-5678"
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                          errors.phone
                            ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20'
                        }`}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Select Service *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Property Address / City *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Maple Ave, Toronto, ON"
                      className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                        errors.address
                          ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20'
                      }`}
                    />
                    {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Project Details &amp; Preferred Timing *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property size (sq ft / stories), specific areas, and preferred dates..."
                      className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                        errors.message
                          ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#1A3A6E] focus:ring-2 focus:ring-[#1A3A6E]/20'
                      }`}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  {status.type === 'error' && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-700">
                      <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {status.type === 'success' && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800">
                      <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F2D61D] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#1A3A6E] shadow-md hover:bg-[#e5c70e] transition disabled:opacity-60 cursor-pointer"
                  >
                    {status.type === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Free Quote Request
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1A3A6E] py-12 text-white text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-extrabold">
            Need Immediate 24/7 Emergency Cleaning Dispatch?
          </h2>
          <p className="mt-2 text-slate-200 text-sm sm:text-base">
            Our emergency response crews are on standby day and night across all service regions.
          </p>
          <a
            href={`tel:${selectedLocation.emergency.replace(/[^0-9]/g, '')}`}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D92B2B] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow hover:bg-red-700 transition"
          >
            <Phone className="h-4 w-4" />
            Call {selectedLocation.emergency}
          </a>
        </div>
      </section>
    </div>
  );
}
