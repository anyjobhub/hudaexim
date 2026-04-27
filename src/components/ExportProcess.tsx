import { MessageCircle, FileCheck, ClipboardCheck, Box, Ship, Headphones } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    icon: MessageCircle,
    step: '01',
    title: 'Send Inquiry',
    desc: 'Contact us with your product requirement, quantity, destination, and preferred specifications.',
    color: '#38bdf8',
  },
  {
    icon: FileCheck,
    step: '02',
    title: 'Receive Quote',
    desc: 'Within 24 hours, receive a detailed price quotation, product specifications, and shipping options.',
    color: '#f59e0b',
  },
  {
    icon: ClipboardCheck,
    step: '03',
    title: 'Confirm Order',
    desc: 'Review and confirm your order. Proforma Invoice issued and payment terms mutually agreed upon.',
    color: '#22c55e',
  },
  {
    icon: Box,
    step: '04',
    title: 'Packaging & QC',
    desc: 'Products quality-checked, packed to export standards, and all documentation prepared & verified.',
    color: '#e07b2a',
  },
  {
    icon: Ship,
    step: '05',
    title: 'Shipment Dispatch',
    desc: 'Cargo loaded and dispatched from Indian port. Bill of Lading and shipping documents shared promptly.',
    color: '#4a90d9',
  },
  {
    icon: Headphones,
    step: '06',
    title: 'Delivery Support',
    desc: 'Real-time tracking assistance, customs support guidance, and prompt response until safe arrival.',
    color: '#9b59b6',
  },
];

export default function ExportProcess() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24"
      style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Simple & Transparent</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="text-gradient-gold">Export Process</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            From initial inquiry to final delivery — a streamlined, transparent process built for global buyers.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map(({ icon: Icon, step, title, desc, color }, i) => (
              <div
                key={step}
                className="group relative p-6 rounded-2xl transition-all duration-400"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  transitionDelay: `${i * 80}ms`,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = `${color}08`;
                  el.style.borderColor = `${color}30`;
                  el.style.transform = 'translateY(-4px)';
                  el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 20px ${color}10`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = 'rgba(255,255,255,0.03)';
                  el.style.borderColor = 'rgba(255,255,255,0.07)';
                  el.style.transform = 'translateY(0)';
                  el.style.boxShadow = 'none';
                }}
              >
                {/* Step watermark */}
                <div className="absolute top-4 right-5 font-outfit text-6xl font-black leading-none select-none transition-colors duration-300"
                  style={{ color: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = `${color}12`}
                >
                  {step}
                </div>

                {/* Icon */}
                <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-7 h-7" style={{ color }} />
                </div>

                {/* Step label */}
                <div className="text-xs font-black tracking-widest uppercase mb-1" style={{ color }}>
                  Step {step}
                </div>
                <h3 className="font-outfit text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>

                {/* Bottom progress line */}
                <div className="absolute bottom-0 left-0 right-0 h-px w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                  style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <a href="#contact" className="btn-primary inline-flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Start Your Inquiry Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
