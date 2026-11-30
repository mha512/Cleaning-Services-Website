import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PlusCircle, Sparkles } from 'lucide-react';
import FaqAccordion from '../components/common/FaqAccordion';
import { FadeInUp } from '../components/common/MotionPrimitives';
import { useLocationContext } from '../context/LocationContext';
import { FAQS, SERVICES_DATA } from '../data/siteData';

export default function Services() {
  const { hash } = useLocation();
  const { addToCart } = useLocationContext();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div>
      {/* Services Hero */}
      <section className="bg-[#1A3A6E] py-16 sm:py-20 text-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#F2D61D]">
            <Sparkles className="h-3.5 w-3.5" />
            Full-Spectrum Cleaning Solutions
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Cleaning &amp; Exterior Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-200 text-base sm:text-lg">
            From spotless residential interiors and corporate offices to streak-free windows,
            gutter clearing, and commercial pressure washing.
          </p>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES_DATA.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <FadeInUp key={service.id}>
                <div
                  id={service.id}
                  className="scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:grid-cols-12"
                >
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-64 sm:h-72 w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#F2D61D] px-3 py-1 text-xs font-extrabold uppercase text-[#1A3A6E] shadow">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A3A6E]">
                        {service.title}
                      </h2>
                      <span className="rounded-lg bg-[#1A3A6E]/10 px-3 py-1 text-sm font-bold text-[#1A3A6E]">
                        Starting at {service.priceFrom}
                      </span>
                    </div>

                    <p className="mt-3 text-slate-600 leading-relaxed">{service.description}</p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-[#1A3A6E] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F2D61D] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#1A3A6E] shadow hover:bg-[#e5c70e] transition"
                      >
                        Request a Quote
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: service.id,
                            title: service.title,
                            price: service.priceFrom,
                            frequency: 'Custom Estimate',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#1A3A6E] hover:bg-slate-50 transition cursor-pointer"
                      >
                        <PlusCircle className="h-4 w-4" />
                        Add to Estimate Cart
                      </button>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-[#1A3A6E] mb-8">
            Service Questions &amp; Answers
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A3A6E] py-14 text-white text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Need a Multi-Service Bundle? Save Up to 15%
          </h2>
          <p className="mt-3 text-slate-200">
            Combine window cleaning, gutter clearing, and pressure washing in a single visit.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F2D61D] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#1A3A6E] hover:bg-[#e5c70e] transition"
          >
            Get Custom Bundle Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
