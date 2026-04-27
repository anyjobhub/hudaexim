import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCountUp } from '../hooks/useCountUp';
import { Users, Globe as Globe2, Package, Star, Clock } from 'lucide-react';

const stats = [
  { icon: Users,   value: 50,  suffix: '+', label: 'Global Clients',       sub: 'Verified buyers' },
  { icon: Globe2,  value: 10,  suffix: '+', label: 'Countries Served',     sub: 'Active markets' },
  { icon: Package, value: 100, suffix: '+', label: 'Shipments Completed',  sub: 'On-time delivery' },
  { icon: Star,    value: 99,  suffix: '%', label: 'Client Satisfaction',  sub: 'Repeat orders' },
  { icon: Clock,   value: 24,  suffix: 'hr', label: 'Response Guarantee', sub: 'Business hours' },
];

function StatCard({ icon: Icon, value, suffix, label, sub, start }: {
  icon: typeof Users;
  value: number;
  suffix: string;
  label: string;
  sub: string;
  start: boolean;
}) {
  const count = useCountUp(value, 2200, start);

  return (
    <div className="group relative flex flex-col items-center p-6 rounded-2xl transition-all duration-400 card-glass hover:-translate-y-2">
      {/* Scan line on hover */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), transparent)',
            animation: 'scanLine 2s ease-in-out infinite',
          }}
        />
      </div>

      {/* Icon */}
      <div className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110"
        style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}>
        <Icon className="w-5 h-5 text-amber-400" />
      </div>

      {/* Value */}
      <div className="font-outfit text-3xl font-black text-gradient-gold mb-0.5 leading-none">
        {count}{suffix}
      </div>

      {/* Label */}
      <div className="text-white/80 text-xs font-semibold tracking-wide text-center">{label}</div>
      <div className="text-white/30 text-[10px] mt-0.5 text-center">{sub}</div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function Stats() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="py-16" style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} start={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
