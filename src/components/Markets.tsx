import { MapPin, Anchor, Globe as Globe2, Ship } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const markets = [
  { name: 'United States',       code: 'USA', region: 'North America', flag: '🇺🇸', color: '#f59e0b' },
  { name: 'United Kingdom',      code: 'UK',  region: 'Europe',       flag: '🇬🇧', color: '#2d9d8f' },
  { name: 'United Arab Emirates',code: 'UAE', region: 'Middle East',  flag: '🇦🇪', color: '#e07b2a' },
  { name: 'Saudi Arabia',        code: 'KSA', region: 'Middle East',  flag: '🇸🇦', color: '#e07b2a' },
  { name: 'Germany',             code: 'DE',  region: 'Europe',       flag: '🇩🇪', color: '#2d9d8f' },
  { name: 'Canada',              code: 'CA',  region: 'North America', flag: '🇨🇦', color: '#f59e0b' },
  { name: 'Singapore',           code: 'SG',  region: 'Asia Pacific', flag: '🇸🇬', color: '#4a90d9' },
  { name: 'Australia',           code: 'AU',  region: 'Asia Pacific', flag: '🇦🇺', color: '#4a90d9' },
  { name: 'Netherlands',         code: 'NL',  region: 'Europe',       flag: '🇳🇱', color: '#2d9d8f' },
  { name: 'South Africa',        code: 'ZA',  region: 'Africa',       flag: '🇿🇦', color: '#9b59b6' },
];

const shippingInfo = [
  {
    icon: Anchor,
    title: 'Ports of Shipment',
    desc: 'Chennai, Krishnapatnam & Vizag — ensuring swift loading and full export documentation.',
    color: '#f59e0b',
  },
  {
    icon: Ship,
    title: 'Shipping Modes',
    desc: 'Sea freight (FCL/LCL) and air freight available based on order size and urgency.',
    color: '#38bdf8',
  },
  {
    icon: MapPin,
    title: 'Flexible Incoterms',
    desc: 'FOB, CIF, C&F — trade terms to suit your import requirements and preferences.',
    color: '#22c55e',
  },
];

export default function Markets() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="markets" className="py-24"
      style={{ background: 'linear-gradient(180deg, #03050e 0%, #070b1c 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">
            <Globe2 className="w-3.5 h-3.5" /> Where We Ship
          </div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Global <span className="text-gradient-gold">Export Markets</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Serving buyers across international markets with reliable shipping and professional documentation.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* World map visual container */}
          <div className="relative rounded-3xl p-8 mb-10 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(10,61,61,0.5) 0%, rgba(2,4,8,0.9) 100%)',
              border: '1px solid rgba(245,158,11,0.15)',
              boxShadow: '0 0 60px rgba(245,158,11,0.05)',
            }}
          >
            {/* Grid decoration */}
            <div className="absolute inset-0 circuit-pattern opacity-20 pointer-events-none rounded-3xl" />

            {/* Globe center */}
            <div className="relative flex flex-col items-center mb-10">
              <div className="relative w-24 h-24 mb-4">
                {/* Orbiting ring */}
                <div className="absolute inset-0 rounded-full animate-spin"
                  style={{ border: '1px dashed rgba(245,158,11,0.3)', animationDuration: '10s' }} />
                <div className="absolute inset-2 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe2 className="w-10 h-10 text-amber-400" />
                </div>
                {/* Ping dots */}
                <div className="absolute -top-1 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-gold-400 animate-ping" />
                <div className="absolute -bottom-1 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-gold-400 animate-ping"
                  style={{ animationDelay: '0.5s' }} />
              </div>
              <p className="text-white/50 text-sm font-medium tracking-wider">Shipping From India To The World</p>
            </div>

            {/* Country Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3">
              {markets.map((market) => (
                <div
                  key={market.code}
                  className="group flex flex-col items-center p-4 rounded-2xl transition-all duration-300 cursor-default"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = `${market.color}12`;
                    el.style.borderColor = `${market.color}35`;
                    el.style.transform = 'translateY(-4px)';
                    el.style.boxShadow = `0 10px 30px rgba(0,0,0,0.3), 0 0 15px ${market.color}20`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = 'rgba(255,255,255,0.04)';
                    el.style.borderColor = 'rgba(255,255,255,0.07)';
                    el.style.transform = 'translateY(0)';
                    el.style.boxShadow = 'none';
                  }}
                >
                  <span className="text-2xl mb-2">{market.flag}</span>
                  <span className="text-white/80 text-xs font-bold text-center leading-tight">{market.name}</span>
                  <span className="text-white/30 text-[10px] mt-0.5">{market.region}</span>
                </div>
              ))}
            </div>

            {/* Floating animated dots */}
            {['top-4 right-8', 'bottom-8 left-12', 'top-1/2 right-16'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} rounded-full animate-ping`}
                style={{
                  width: i === 0 ? 10 : 8,
                  height: i === 0 ? 10 : 8,
                  background: ['#f59e0b', '#2d9d8f', '#e07b2a'][i],
                  opacity: 0.5,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${2 + i * 0.5}s`,
                }}
              />
            ))}
          </div>

          {/* Shipping info cards */}
          <div className="grid sm:grid-cols-3 gap-5">
            {shippingInfo.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="p-6 rounded-2xl transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${color}30`;
                  el.style.background = `${color}08`;
                  el.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = 'rgba(255,255,255,0.07)';
                  el.style.background = 'rgba(255,255,255,0.03)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h4 className="font-bold text-white text-sm mb-1.5">{title}</h4>
                <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
