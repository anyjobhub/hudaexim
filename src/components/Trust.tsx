import { FileText, ShieldCheck, Package, Globe as Globe2, Link2, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const trustItems = [
  {
    icon: FileText,
    title: 'Export Documentation Support',
    desc: 'Phytosanitary certificates, Certificate of Origin, COA, packing lists — all managed professionally.',
    color: '#f59e0b',
  },
  {
    icon: ShieldCheck,
    title: 'Lab-Quality Tested Products',
    desc: 'Third-party laboratory tested for moisture, purity, and compliance with importing country regulations.',
    color: '#38bdf8',
  },
  {
    icon: Package,
    title: 'Professional Packaging',
    desc: 'Export-standard packaging — PP bags, HDPE, Kraft, or custom branding per buyer requirement.',
    color: '#e07b2a',
  },
  {
    icon: Globe2,
    title: 'International Standards Aligned',
    desc: 'Processes aligned with global food safety and export standards for seamless import clearance.',
    color: '#4a90d9',
  },
  {
    icon: Link2,
    title: 'Reliable Supply Chain',
    desc: 'Strong direct relationships with farmers and processing units ensuring consistent supply year-round.',
    color: '#9b59b6',
  },
  {
    icon: Award,
    title: 'APEDA Registered Exporter',
    desc: 'Government of India authorized for agricultural exports — providing buyers maximum trust and confidence.',
    color: '#22c55e',
  },
];

export default function Trust() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24"
      style={{ background: 'linear-gradient(180deg, #03050e 0%, #070b1c 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Our Commitments</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Built on <span className="text-gradient-gold">Trust & Standards</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Every commitment backed by processes, documentation, and a genuine drive for excellence.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {trustItems.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="group flex gap-5 p-6 rounded-2xl transition-all duration-400"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = `${color}07`;
                el.style.borderColor = `${color}28`;
                el.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(255,255,255,0.03)';
                el.style.borderColor = 'rgba(255,255,255,0.07)';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="group p-6 rounded-2xl flex flex-col justify-between"
            style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.04) 100%)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(245,158,11,0.15)' }}>
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-bold text-white text-sm mb-2">Ready to Source from India?</h3>
              <p className="text-white/50 text-xs leading-relaxed">
                Get in touch with our team and receive your tailored export quotation within 24 hours.
              </p>
            </div>
            <a href="#contact"
              className="mt-5 btn-primary inline-flex items-center gap-2 py-2.5 px-5 text-xs">
              Contact Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
