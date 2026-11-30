import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnimatedCounter, FadeInUp } from '../components/common/MotionPrimitives';
import { STATS_DATA, TEAM_MEMBERS } from '../data/siteData';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Safety & Accountability',
    desc: 'OSHA-certified crews, $5M liability coverage, and documented safety checklists on every site.',
  },
  {
    icon: Sparkles,
    title: 'Obsessive Attention to Detail',
    desc: 'We clean the corners, window tracks, and baseboards others overlook.',
  },
  {
    icon: HeartHandshake,
    title: 'People-First Integrity',
    desc: 'Upfront pricing, living wages for our technicians, and honest communication.',
  },
  {
    icon: Award,
    title: 'Environmental Stewardship',
    desc: 'Biodegradable, non-toxic formulas and pure-water filtration that minimize water waste.',
  },
];

export default function About() {
  const { hash } = useLocation();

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
      {/* About Hero */}
      <section className="bg-[#1A3A6E] py-16 sm:py-20 text-white text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#F2D61D]">
            18+ Years of Trusted Excellence
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Aurum Cleaning Services
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed">
            Built on precision, safety, and hospitality—delivering North America’s most dependable
            residential and commercial property care since 2008.
          </p>
        </div>
      </section>

      {/* Company Introduction & Our Story */}
      <section id="story" className="scroll-mt-24 py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <FadeInUp>
              <img
                src="/images/team-professionals.jpg"
                alt="Aurum professional cleaning team"
                className="h-[360px] w-full rounded-2xl object-cover shadow-xl"
              />
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
                Our Story
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#1A3A6E]">
                From a Single Window Truck to a Continental Leader
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Aurum began in 2008 with one commercial van, two pure-water poles, and a simple
                promise: show up on time, treat every property like our own, and never leave until
                the glass and surfaces shine.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Today, over 320 certified Aurum specialists serve residential neighborhoods,
                corporate towers, and retail campuses across major US and Canadian metros—backed by
                modern scheduling, eco-safe chemistry, and 24/7 emergency dispatch.
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 bg-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <FadeInUp>
            <div className="h-full rounded-2xl bg-white p-8 border border-slate-200 shadow-xs">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3A6E] text-[#F2D61D]">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-[#1A3A6E]">Our Mission</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To elevate the cleanliness, health, and curb appeal of every home and workplace we
                touch—combining skilled craftsmanship, eco-friendly technology, and effortless
                customer care.
              </p>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div className="h-full rounded-2xl bg-white p-8 border border-slate-200 shadow-xs">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2D61D] text-[#1A3A6E]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-[#1A3A6E]">Our Vision</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To set the North American gold standard in property maintenance—where every client
                experiences transparent pricing, zero-stress scheduling, and results that exceed
                expectations.
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1A3A6E] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS_DATA.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#F2D61D]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm uppercase tracking-wider text-slate-200">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Our Values */}
      <section id="why-us" className="scroll-mt-24 py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1A3A6E]">
              Core Values &amp; Trust Indicators
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#1A3A6E]">
              Why Clients Trust Aurum Year After Year
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs"
                >
                  <Icon className="h-7 w-7 text-[#1A3A6E]" />
                  <h3 className="mt-4 text-lg font-bold text-[#1A3A6E]">{val.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Trust Badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 rounded-2xl bg-[#1A3A6E]/5 p-6 text-sm font-semibold text-[#1A3A6E]">
            {[
              'BBB A+ Accredited Business',
              '$5M Commercial Liability Insurance',
              'WSIB / Workers’ Comp Compliant',
              '100% 24-Hour Sparkling Guarantee',
            ].map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#1A3A6E]" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="scroll-mt-24 py-16 sm:py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-[#1A3A6E]">Leadership Team</h2>
            <p className="mt-2 text-slate-600">
              Experienced operations, safety, and hospitality leaders guiding every crew.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm"
              >
                <img src={member.image} alt={member.name} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#1A3A6E]">{member.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {member.role}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A3A6E] py-14 text-white text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Experience the Aurum Difference Today
          </h2>
          <p className="mt-3 text-slate-200">
            Request your personalized residential or commercial estimate in 60 seconds.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F2D61D] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#1A3A6E] hover:bg-[#e5c70e] transition"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
