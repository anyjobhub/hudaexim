import { ArrowRight, ShieldCheck, Package, Truck, Globe as Globe2, Zap, Star, Download, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const badges = [
  { icon: ShieldCheck, label: 'APEDA Certified',  sub: 'Govt. Recognized' },
  { icon: Package,     label: 'Bulk Ready',        sub: '1 MT Minimum'    },
  { icon: Truck,       label: 'Global Delivery',   sub: '10+ Countries'   },
  { icon: Globe2,      label: 'Export Grade',      sub: 'Lab Tested'      },
];

const stats = [
  { value: '50+',  label: 'Global Buyers'     },
  { value: '10+',  label: 'Countries'          },
  { value: '100+', label: 'Shipments'          },
  { value: '24hr', label: 'Response Time'      },
];

function Particle({ x, y, delay, size, color }: { x: number; y: number; delay: number; size: number; color: string }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`, top: `${y}%`,
        width: size, height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        animation: `particle ${6 + delay}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

const particles = [
  { x: 8,  y: 18, delay: 0,   size: 5, color: 'rgba(245,158,11,0.7)'  },
  { x: 88, y: 12, delay: 1.5, size: 4, color: 'rgba(56,189,248,0.6)'  },
  { x: 18, y: 78, delay: 0.7, size: 6, color: 'rgba(245,158,11,0.5)'  },
  { x: 78, y: 82, delay: 2.2, size: 3, color: 'rgba(16,185,129,0.6)'  },
  { x: 50, y: 8,  delay: 1.1, size: 5, color: 'rgba(252,211,77,0.5)'  },
  { x: 92, y: 48, delay: 0.3, size: 7, color: 'rgba(56,189,248,0.5)'  },
  { x: 4,  y: 52, delay: 1.8, size: 4, color: 'rgba(16,185,129,0.5)'  },
  { x: 62, y: 92, delay: 0.9, size: 5, color: 'rgba(245,158,11,0.4)'  },
  { x: 35, y: 6,  delay: 2.5, size: 3, color: 'rgba(56,189,248,0.7)'  },
  { x: 72, y: 25, delay: 1.3, size: 4, color: 'rgba(252,211,77,0.6)'  },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #03050e 0%, #070b1c 40%, #0c1232 70%, #091828 100%)' }}
    >
      {/* ── Hero background image — Indian spices market ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/2871757/pexels-photo-2871757.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          opacity: 0.18,
          mixBlendMode: 'luminosity',
        }}
      />
      {/* Gradient overlay to darken edges */}
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(3,5,14,0.6) 100%)',
        }}
      />

      {/* ── Grid lines / blueprint ── */}
      <div className="absolute inset-0 circuit-pattern opacity-25" />

      {/* ── Ambient glow orbs ── */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)', animation: 'ambientPulse 8s ease-in-out infinite' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)', animation: 'ambientPulse 10s ease-in-out 2s infinite' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.03) 0%, transparent 60%)' }} />

      {/* ── Floating particles ── */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* ── Amber scan line ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.4), transparent)', animation: 'scanLine 8s ease-in-out infinite' }} />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">

        {/* Trust pill */}
        <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-outfit text-amber-400 text-xs font-bold tracking-[0.25em] uppercase">
            India's Trusted Agro Exporter
          </span>
          <span className="w-px h-3 bg-amber-500/30" />
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-amber-400/70 text-xs">APEDA Certified</span>
        </div>

        {/* Headline */}
        <h1 className={`font-outfit text-5xl sm:text-6xl lg:text-8xl font-black leading-[1.05] mb-6 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-white">Exporting India's</span>{' '}
          <span className="block text-gradient-amber">Finest Agro</span>
          <span className="block" style={{ color: 'rgba(241,245,249,0.85)' }}>Products Worldwide</span>
        </h1>

        {/* Sub-headline */}
        <p className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ color: 'rgba(241,245,249,0.5)' }}>
          Premium Dry Red Chillies, Dehydrated Onion Flakes & Coffee Beans.
          <span style={{ color: '#fbbf24' }}> Trusted by 50+ global buyers</span> with
          lab-verified quality and reliable logistics.
        </p>

        {/* CTA Row */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <a href="#contact" className="btn-primary group">
            Get Free Export Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#products" className="btn-outline group">
            <Package className="w-4 h-4" />
            Explore Products
          </a>
          <a href="/HUDA-EXIM-Brochure.html" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{ color: 'rgba(241,245,249,0.55)', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(241,245,249,0.9)';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.22)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.08)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(241,245,249,0.55)';
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)';
            }}
          >
            <Download className="w-4 h-4" />
            Download Brochure
          </a>
        </div>

        {/* Quick stats */}
        <div className={`flex flex-wrap items-center justify-center gap-8 mb-14 transition-all duration-700 delay-[350ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {stats.map(({ value, label }, i) => (
            <div key={label} className="flex items-center gap-5">
              <div className="text-center">
                <p className="font-outfit text-2xl font-black text-gradient-amber leading-none">{value}</p>
                <p className="text-[11px] mt-0.5" style={{ color: 'rgba(241,245,249,0.35)' }}>{label}</p>
              </div>
              {i < stats.length - 1 && <div className="w-px h-8" style={{ background: 'rgba(255,255,255,0.08)' }} />}
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto transition-all duration-700 delay-[400ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {badges.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300 cursor-default"
              style={{ background: 'rgba(10,15,40,0.6)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(245,158,11,0.08)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(245,158,11,0.3)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.4), 0 0 16px rgba(245,158,11,0.1)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(10,15,40,0.6)';
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(245,158,11,0.15)' }}>
                <Icon className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xs font-semibold" style={{ color: 'rgba(241,245,249,0.8)' }}>{label}</span>
              <span className="text-[10px]" style={{ color: 'rgba(241,245,249,0.3)' }}>{sub}</span>
            </div>
          ))}
        </div>

        {/* Response badge */}
        <div className={`mt-8 transition-all duration-700 delay-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', color: '#34d399' }}>
            <Zap className="w-3 h-3" />
            Response within 24 business hours — guaranteed
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(245,158,11,0.6), transparent)' }} />
        <ChevronDown className="w-4 h-4 text-amber-500 animate-bounce" />
      </div>
    </section>
  );
}
