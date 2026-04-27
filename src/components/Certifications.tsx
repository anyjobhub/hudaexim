import { ShieldCheck, Award, FileCheck, Globe, ExternalLink } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const certs = [
  {
    icon: ShieldCheck,
    code: 'APEDA',
    name: 'Agricultural & Processed Food Products Export Development Authority',
    number: 'APEDA/REG/2020/XXXXX',
    desc: 'Government of India statutory authority for development and promotion of agricultural and processed food exports. Mandatory for all agro commodity exporters.',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.2)',
  },
  {
    icon: Globe,
    code: 'IEC',
    name: 'Import Export Code — Directorate General of Foreign Trade',
    number: 'IEC: XXXXXXXX',
    desc: 'Mandatory 10-digit code issued by DGFT (Ministry of Commerce) required for all export/import operations from India. Registered and active.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.15)',
    border: 'rgba(245,158,11,0.2)',
  },
  {
    icon: Award,
    code: 'FSSAI',
    name: 'Food Safety and Standards Authority of India',
    number: 'FSSAI Lic: XXXXXXXXXXXXXX',
    desc: 'Central FSSAI license confirming compliance with Indian food safety & standards regulations. Essential for all food commodity processors and exporters.',
    color: '#22c55e',
    glow: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.2)',
  },
  {
    icon: FileCheck,
    code: 'GSTIN',
    name: 'Goods and Services Tax Identification Number',
    number: 'GSTIN: 37XXXXXXXXXXX',
    desc: 'Active GST registration confirming HUDA EXIM is a legally registered business entity under Indian tax laws. All export invoices are GSTIN compliant.',
    color: '#e07b2a',
    glow: 'rgba(224,123,42,0.12)',
    border: 'rgba(224,123,42,0.2)',
  },
];

const additionalCerts = [
  { name: 'Phytosanitary Certificate',  desc: 'Issued per shipment',         icon: '🌿' },
  { name: 'Certificate of Origin',      desc: 'Country of origin proof',     icon: '📜' },
  { name: 'COA (Lab Analysis)',         desc: 'Third-party tested',          icon: '🔬' },
  { name: 'Halal Certification',        desc: 'On buyer request',            icon: '☪️' },
  { name: 'Non-GMO Declaration',        desc: 'All products non-GMO',        icon: '🌾' },
  { name: 'Fumigation Certificate',     desc: 'Pest-free certification',     icon: '🛡️' },
];

export default function Certifications() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="certifications" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #03050e 0%, #070b1c 100%)' }}>

      {/* Background decoration */}
      <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(245,158,11,0.4), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified & Compliant
          </div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="text-gradient-gold">Certifications</span> & Registrations
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            HUDA EXIM is fully licensed and compliant with all Indian government export regulations.
            Every shipment is backed by official documentation — giving global buyers complete confidence.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        {/* Main Certifications */}
        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {certs.map(({ icon: Icon, code, name, number, desc, color, glow, border }) => (
            <div
              key={code}
              className="cert-badge group relative flex flex-col p-6"
            >
              {/* Glow bg on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${glow} 0%, transparent 70%)` }} />

              {/* Icon */}
              <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: `${glow}`, border: `1px solid ${border}` }}>
                <Icon className="w-7 h-7" style={{ color }} />
              </div>

              {/* Code badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black tracking-wider mb-3 self-start"
                style={{ background: `${glow}`, border: `1px solid ${border}`, color }}>
                ✓ {code}
              </div>

              <h3 className="text-white font-bold text-sm leading-snug mb-1">{name}</h3>
              <p className="text-white/35 text-[11px] font-mono mb-3">{number}</p>
              <p className="text-white/50 text-xs leading-relaxed flex-1">{desc}</p>

              {/* Verify link placeholder */}
              <a href="#contact"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-200"
                style={{ color: color + 'aa' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = color}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = color + 'aa'}
              >
                Verify Certificate <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>

        {/* Additional certifications */}
        <div className={`transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest text-center mb-5">
            Per-Shipment Documentation
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {additionalCerts.map(({ name, desc, icon }) => (
              <div key={name} className="flex flex-col items-center gap-2 p-4 rounded-2xl text-center transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(245,158,11,0.06)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(245,158,11,0.2)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.03)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                }}
              >
                <span className="text-2xl">{icon}</span>
                <p className="text-white/70 text-xs font-semibold leading-tight">{name}</p>
                <p className="text-white/30 text-[10px]">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust statement */}
        <div className={`mt-10 p-6 rounded-2xl text-center transition-all duration-700 delay-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
          style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
          <p className="text-white/70 text-sm max-w-2xl mx-auto leading-relaxed">
            <span className="text-amber-400 font-bold">All certifications are current and verified.</span>{' '}
            Physical certificate copies are provided with every shipment. Buyers can request digital copies at any time during the inquiry process.
          </p>
        </div>
      </div>
    </section>
  );
}
