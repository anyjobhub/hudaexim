import { ShieldCheck, DollarSign, Clock, Package, Network, FileText, Globe as Globe2, MessageSquare } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Strict Quality Inspection',
    desc: 'Every lot undergoes rigorous testing for purity, moisture content, and visual grading before dispatch.',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.1)',
  },
  {
    icon: DollarSign,
    title: 'Competitive Farm-Gate Pricing',
    desc: 'Direct farm-to-export sourcing eliminates middlemen, delivering maximum value for global buyers.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.1)',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery, Every Time',
    desc: 'We commit to agreed timelines. Your shipment departs on schedule — every time, without exception.',
    color: '#22c55e',
    glow: 'rgba(16,185,129,0.08)',
  },
  {
    icon: Package,
    title: 'High-Volume Capacity',
    desc: 'Equipped to handle large-volume FCL orders with consistent quality across multiple containers.',
    color: '#e07b2a',
    glow: 'rgba(224,123,42,0.1)',
  },
  {
    icon: Network,
    title: 'Trusted Sourcing Network',
    desc: 'Deep-rooted relationships with farmers and processors across Andhra Pradesh, Maharashtra, and beyond.',
    color: '#9b59b6',
    glow: 'rgba(155,89,182,0.1)',
  },
  {
    icon: FileText,
    title: 'Professional Documentation',
    desc: 'Complete export documentation — phytosanitary, COA, invoice, packing list — handled seamlessly.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.1)',
  },
  {
    icon: Globe2,
    title: 'Global Export Standards',
    desc: 'Products processed and packaged to meet international import regulations and buyer specifications.',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.1)',
  },
  {
    icon: MessageSquare,
    title: '24-Hour Response Guarantee',
    desc: 'Dedicated point of contact ensuring prompt, clear communication throughout your order journey.',
    color: '#22c55e',
    glow: 'rgba(16,185,129,0.08)',
  },
];

export default function WhyUs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>

      {/* Background decorations */}
      <div className="absolute inset-0 circuit-pattern opacity-15 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 60%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Our Advantage</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Why Choose <span className="text-gradient-gold">HUDA EXIM</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            We bring reliability, quality, and professionalism to every international trade relationship.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {reasons.map(({ icon: Icon, title, desc, color, glow }, i) => (
            <div
              key={title}
              className="group p-6 rounded-2xl transition-all duration-400 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transitionDelay: `${i * 60}ms`,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = glow;
                el.style.borderColor = `${color}30`;
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 20px ${color}15`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = 'rgba(255,255,255,0.03)';
                el.style.borderColor = 'rgba(255,255,255,0.07)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2 leading-snug">{title}</h3>
              <p className="text-white/45 text-xs leading-relaxed">{desc}</p>

              {/* Bottom indicator */}
              <div className="mt-4 h-px w-0 group-hover:w-full transition-all duration-400 rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
