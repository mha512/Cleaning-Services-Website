import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Users,
} from 'lucide-react';
import HeroQuoteForm from '../components/forms/HeroQuoteForm';
import FaqAccordion from '../components/common/FaqAccordion';
import {
  AnimatedCounter,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
} from '../components/common/MotionPrimitives';
import {
  FAQS,
  PROCESS_STEPS,
  SERVICE_AREAS,
  SERVICES_DATA,
  STATS_DATA,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/siteData';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: '$5M Insured & Bonded',
    desc: 'Full commercial liability and workers’ compensation coverage on every residential and corporate job.',
  },
  {
    icon: Users,
    title: 'Background-Checked Pros',
    desc: 'Uniformed, W-2 trained technicians—never unvetted subcontractors—in branded service vehicles.',
  },
  {
    icon: Leaf,
    title: 'Eco-Safe Pure Water Tech',
    desc: 'Biodegradable solutions and deionized pure-water systems safe for families, pets, and landscaping.',
  },
  {
    icon: Clock,
    title: 'On-Time & 24/7 Dispatch',
    desc: 'Punctual arrival windows plus rapid 24/7 emergency response for urgent commercial or storm needs.',
  },
  {
    icon: ThumbsUp,
    title: '100% Sparkling Guarantee',
    desc: 'If any detail falls short, we return within 24 hours to re-clean at zero additional cost.',
  },
  {
    icon: Award,
    title: 'Upfront Transparent Pricing',
    desc: 'Detailed written estimates before work begins with zero hidden fees or surprise surcharges.',
  },
];

export default function Home() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="overflow-x-hidden">
      {/* 3, 4, 5. HERO SECTION (Reference-Inspired Layout) */}
      <section className="relative min-h-[580px] lg:min-h-[630px] flex items-center bg-[#102549] overflow-hidden">
        {/* Background Photo */}
        <img
          src="/images/hero-cleaning.jpg"
          alt="Professional exterior and window cleaning technicians working on a modern glass facade"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Deep Navy Gradient Overlay (matching reference left navy wash) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(98deg, rgba(16,37,73,0.92) 0%, rgba(26,58,110,0.84) 48%, rgba(16,37,73,0.42) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Headline & CTA */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-white space-y-4"
            >
              <p className="text-sm sm:text-base font-medium uppercase tracking-[0.14em] text-slate-200">
                North America’s Smart Choice For
              </p>

              <h1 className="space-y-1">
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white">
                  Window &amp; Gutter Cleaning
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white">
                  Residential, Commercial &amp; Pressure Washing
                </span>
                <span className="block pt-2 text-4xl sm:text-5xl lg:text-[56px] font-light uppercase tracking-wide leading-none text-white">
                  For A <span className="font-normal text-[#F2D61D]">Sparkling</span>
                </span>
              </h1>

              <p className="text-base sm:text-xl font-medium uppercase tracking-wider text-slate-100">
                Clean That’s Second To None
              </p>

              <p className="max-w-xl text-sm sm:text-base text-slate-200/90 leading-relaxed pt-1">
                Trusted by 48,500+ homeowners and commercial facility managers across the US &amp;
                Canada for spotless interiors, streak-free glass, and exterior restoration.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded bg-[#F2D61D] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#1A3A6E] shadow-lg hover:bg-[#e5c70e] hover:-translate-y-0.5 transition-all"
                >
                  Free Estimate Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition"
                >
                  Explore Services
                </Link>
              </div>
            </motion.div>

            {/* Right Golden-Yellow Free Quote Form */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <HeroQuoteForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. TRUSTED COMPANY STATISTICS / COUNTERS */}
      <section className="bg-[#1A3A6E] py-10 text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS_DATA.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#F2D61D]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-wider text-slate-200">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR SERVICES SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A3A6E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1A3A6E]">
              <Sparkles className="h-3.5 w-3.5 text-[#1A3A6E]" />
              Complete Property Care
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              Our Premium Cleaning Services
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Tailored interior and exterior maintenance solutions delivered by certified,
              insured professionals.
            </p>
          </FadeInUp>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service) => (
              <StaggerItem key={service.id}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#F2D61D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1A3A6E] shadow">
                      {service.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-[#1A3A6E]">{service.title}</h3>
                      <span className="text-xs font-bold text-slate-500">From {service.priceFrom}</span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {service.shortDesc}
                    </p>
                    <Link
                      to={`/services#${service.id}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1A3A6E] hover:text-[#102549] group-hover:gap-2.5 transition-all"
                    >
                      View Service Details
                      <ArrowRight className="h-4 w-4 text-[#F2D61D] fill-[#1A3A6E]" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. RESIDENTIAL CLEANING SECTION */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <FadeInUp>
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/images/residential-cleaning.jpg"
                  alt="Spotless modern residential living room cleaned by Aurum"
                  className="h-[340px] sm:h-[400px] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1A3A6E]">
                    Eco-Safe Home Care
                  </p>
                  <p className="text-sm font-semibold text-slate-700">
                    100% Non-Toxic &amp; Pet-Friendly Formulas
                  </p>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
                Residential Cleaning
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
                A Healthier, Spotless Home Without Lifting a Finger
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Whether you need weekly recurring upkeep, a seasonal deep clean, or a stress-free
                move-in turnover, our background-checked residential teams follow a 40-point room-by-room
                checklist.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Kitchens, baths, bedrooms & living spaces sanitized top to bottom',
                  'HEPA filtration vacuuming for allergy & dust reduction',
                  'Flexible weekly, bi-weekly, monthly, or one-time visits',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-[#1A3A6E] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-lg bg-[#F2D61D] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-[#1A3A6E] shadow hover:bg-[#e5c70e] transition"
                >
                  Book Home Cleaning
                </Link>
                <Link
                  to="/services#residential"
                  className="rounded-lg border border-[#1A3A6E]/30 px-6 py-3 text-sm font-bold text-[#1A3A6E] hover:bg-[#1A3A6E]/5 transition"
                >
                  Learn More
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 9. COMMERCIAL CLEANING SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <FadeInUp className="order-2 lg:order-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
                Commercial &amp; Janitorial
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
                Spotless Workplaces That Elevate Your Brand
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                From corporate headquarters and medical clinics to retail showrooms and multi-unit
                properties, Aurum delivers dependable day-porter and after-hours janitorial care.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Dedicated account manager & digital quality inspection logs',
                  'OSHA-compliant sanitization for high-traffic lobbies & restrooms',
                  'Custom night & weekend schedules with zero workflow disruption',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-[#1A3A6E] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-lg bg-[#1A3A6E] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-[#102549] transition"
                >
                  Request Commercial Bid
                </Link>
                <Link
                  to="/services#commercial"
                  className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-bold text-[#1A3A6E] hover:bg-slate-50 transition"
                >
                  View Capabilities
                </Link>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1} className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/images/commercial-cleaning.jpg"
                  alt="Modern commercial office interior maintained by Aurum"
                  className="h-[340px] sm:h-[400px] w-full object-cover"
                />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 10. WINDOW CLEANING & PRESSURE WASHING SECTIONS */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F2D61D]">
              Exterior Specialists
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">
              Window Cleaning &amp; Pressure Washing
            </h2>
            <p className="mt-3 text-slate-300">
              Protect your property’s curb appeal and structural longevity with pure-water glass
              care and calibrated exterior washing.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Window Cleaning Card */}
            <FadeInUp>
              <div className="overflow-hidden rounded-2xl bg-[#1A3A6E] border border-white/10 shadow-xl flex flex-col h-full">
                <img
                  src="/images/window-cleaning.jpg"
                  alt="Technician performing streak-free window cleaning"
                  className="h-64 w-full object-cover"
                />
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-[#F2D61D]">
                    Streak-Free Window &amp; Gutter Care
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed flex-1">
                    Pure deionized water-fed poles and master squeegee work leave glass, frames,
                    and screens crystal clear—paired with full gutter debris clearing and downspout
                    flushing.
                  </p>
                  <Link
                    to="/services#window"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#F2D61D] transition"
                  >
                    Explore Window &amp; Gutter Services <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeInUp>

            {/* Pressure Washing Card */}
            <FadeInUp delay={0.1}>
              <div className="overflow-hidden rounded-2xl bg-[#1A3A6E] border border-white/10 shadow-xl flex flex-col h-full">
                <img
                  src="/images/pressure-washing.jpg"
                  alt="Exterior technician pressure washing stone and concrete surfaces"
                  className="h-64 w-full object-cover"
                />
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-[#F2D61D]">
                    High-Power &amp; Soft-Wash Restoration
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed flex-1">
                    Blast away years of grime, moss, oil stains, and algae from concrete driveways,
                    stone patios, siding, and commercial storefronts without damaging delicate
                    surfaces.
                  </p>
                  <Link
                    to="/services#pressure-washing"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#F2D61D] transition"
                  >
                    Explore Pressure Washing <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 11. WHY CHOOSE US SECTION */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              The Aurum Standard
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              Why Thousands Choose Aurum
            </h2>
          </FadeInUp>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md transition">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3A6E] text-[#F2D61D]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#1A3A6E]">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 12. HOW OUR PROCESS WORKS SECTION */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              Simple 4-Step Experience
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              How Our Process Works
            </h2>
          </FadeInUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <FadeInUp key={item.step} delay={idx * 0.08}>
                <div className="relative h-full rounded-2xl bg-slate-50 p-6 border border-slate-200/80">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2D61D] text-base font-extrabold text-[#1A3A6E] shadow-xs">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#1A3A6E]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 13. PROFESSIONAL CLEANING TEAM SECTION */}
      <section className="py-16 sm:py-20 bg-[#1A3A6E]/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              Leadership &amp; Field Experts
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              Meet Our Cleaning Professionals
            </h2>
          </FadeInUp>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <FadeInUp key={member.name} delay={idx * 0.08}>
                <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-60 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#1A3A6E]">{member.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-600 mt-0.5">
                      {member.role}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">{member.experience}</p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 14. CUSTOMER TESTIMONIALS */}
      <section id="testimonials" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              Verified Client Reviews
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              What Our Customers Say
            </h2>
          </FadeInUp>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <FadeInUp key={t.name} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-xs">
                  <div>
                    <div className="flex items-center gap-1 text-[#F2D61D]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#F2D61D] text-amber-500" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed italic">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="font-bold text-[#1A3A6E] text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.role} · {t.service}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 15. SERVICE AREAS SECTION */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              North America Coverage
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              Service Areas Across US &amp; Canada
            </h2>
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.region}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <MapPin className="h-5 w-5 text-[#1A3A6E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#1A3A6E] text-base">{area.region}</h3>
                  <p className="mt-1 text-sm text-slate-600">{area.cities}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 16. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              Common Questions
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1A3A6E]">
              Frequently Asked Questions
            </h2>
          </FadeInUp>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* 17. FINAL CALL-TO-ACTION SECTION */}
      <section className="bg-[#1A3A6E] py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready for a <span className="text-[#F2D61D]">Sparkling</span> Clean Property?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Get a fast, no-obligation estimate in under 60 seconds or speak directly with our
            24/7 dispatch specialists.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F2D61D] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#1A3A6E] shadow-lg hover:bg-[#e5c70e] transition"
            >
              Get My Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:18005550192"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              <Phone className="h-4 w-4 text-[#F2D61D]" />
              Call 1-800-555-0192
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
