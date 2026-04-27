import { CheckCircle2, ArrowRight, Calendar, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const highlights = [
  'APEDA-registered — legal compliance for all agro exports',
  'Strict multi-stage quality control at every procurement stage',
  'Professional export packaging meeting global food standards',
  'Timely shipment with real-time tracking and document support',
  'Direct farm-to-export sourcing eliminating unnecessary middlemen',
  'Dedicated account manager for each buyer relationship',
];

const milestones = [
  { year: '2020', event: 'HUDA EXIM Founded', sub: 'Andhra Pradesh, India' },
  { year: '2021', event: 'APEDA Registration', sub: 'Export license secured' },
  { year: '2022', event: 'First International Shipment', sub: 'UAE market entry' },
  { year: '2023', event: '10+ Countries Reached', sub: 'Global network built' },
  { year: '2024', event: '100+ Shipments Milestone', sub: 'Zero quality rejections' },
  { year: '2025', event: 'Premium Grade Expansion', sub: 'Coffee beans added' },
];

export default function About() {
  const { ref: leftRef,  isVisible: leftVisible  } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #03050e 0%, #070b1c 100%)' }}>

      {/* Decorations */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Who We Are</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            About <span className="text-gradient-gold">HUDA EXIM</span>
          </h2>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Image side */}
          <div
            ref={leftRef}
            className={`relative transition-all duration-700 ${
              leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden"
              style={{ border: '1px solid rgba(245,158,11,0.15)' }}>
              <img
                src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="HUDA EXIM export operations and quality control in Andhra Pradesh India"
                loading="lazy"
                width="900"
                height="600"
                className="w-full h-[400px] object-cover"
                style={{ filter: 'brightness(0.7) saturate(0.85)' }}
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(2,4,8,0.8) 100%)' }} />
            </div>

            {/* Floating info card */}
            <div className="absolute -bottom-6 -right-4 lg:-right-6 p-5 rounded-2xl w-52"
              style={{
                background: 'rgba(7,11,28,0.95)',
                border: '1px solid rgba(245,158,11,0.25)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(245,158,11,0.1)',
                backdropFilter: 'blur(20px)',
              }}>
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-amber-400" />
                <p className="text-amber-400 text-xs font-bold uppercase tracking-wider">Established</p>
              </div>
              <p className="font-outfit text-2xl font-black text-white">2020</p>
              <p className="text-amber-400/60 text-xs mt-1">Andhra Pradesh, India</p>
              <div className="mt-3 flex items-end gap-1 h-6">
                {[12, 16, 20, 24, 28, 24].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm"
                    style={{ height: h, background: 'linear-gradient(to top, #f59e0b, #fcd34d)' }} />
                ))}
              </div>
            </div>

            {/* Gold accent block */}
            <div className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl -z-10"
              style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }} />

            {/* Timeline */}
            <div className="mt-14 space-y-2">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-amber-500/50" /> Company Timeline
              </p>
              {milestones.map(({ year, event, sub }) => (
                <div key={year} className="flex items-center gap-4 p-3 rounded-xl transition-all duration-200"
                  style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(245,158,11,0.05)';
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(245,158,11,0.2)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.background = '';
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)';
                  }}
                >
                  <span className="font-outfit text-xs font-black text-amber-400 w-10 flex-shrink-0">{year}</span>
                  <div className="w-px h-6 flex-shrink-0" style={{ background: 'rgba(245,158,11,0.3)' }} />
                  <div>
                    <p className="text-white/80 text-xs font-semibold">{event}</p>
                    <p className="text-white/35 text-[10px]">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Text side */}
          <div
            ref={rightRef}
            className={`transition-all duration-700 delay-200 ${
              rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase">Trusted Global Partner</span>
            </div>

            <p className="text-white/65 text-lg leading-relaxed mb-5">
              HUDA EXIM is an <span className="text-amber-400 font-semibold">APEDA-registered</span> Indian export company
              specializing in high-quality agricultural commodities. We help global buyers source premium Indian produce through
              reliable procurement, strict quality checks, professional packaging, and timely shipment.
            </p>

            <p className="text-white/65 text-lg leading-relaxed mb-8">
              Our mission is to build long-term international partnerships through trust, consistency, and excellence —
              serving buyers across <span className="text-amber-400 font-semibold">USA, UK, UAE, Saudi Arabia, Canada, Singapore, and Europe</span>.
            </p>

            <div className="space-y-2.5 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-white/60 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="btn-primary flex items-center gap-2">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#certifications" className="btn-outline flex items-center gap-2">
                View Certifications
              </a>
            </div>

            {/* Quick trust stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: '5+',    l: 'Years Active' },
                { v: '0',     l: 'Quality Rejections' },
                { v: '100%',  l: 'Compliant Docs' },
              ].map(({ v, l }) => (
                <div key={l} className="p-4 rounded-xl text-center"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <p className="font-outfit text-xl font-black text-gradient-gold">{v}</p>
                  <p className="text-white/40 text-[11px] mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
