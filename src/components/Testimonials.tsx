import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    text: 'Excellent onion flakes quality and smooth shipment process. The moisture levels were perfectly maintained and documentation was flawless. Highly recommend HUDA EXIM for serious bulk buyers.',
    author: 'Ahmad Al-Rasheed',
    role: 'Import Manager',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    rating: 5,
  },
  {
    text: 'Reliable supplier for dry red chilli bulk orders. We have been sourcing from HUDA EXIM for over a year and the consistency in quality and timely delivery has been outstanding.',
    author: 'James Mitchell',
    role: 'Head of Procurement',
    country: 'United Kingdom',
    flag: '🇬🇧',
    rating: 5,
  },
  {
    text: 'Professional communication and consistent quality every time. The export documentation support they provide makes the import clearance process very smooth for our team.',
    author: 'Mohammed Al-Otaibi',
    role: 'Trading Director',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    rating: 5,
  },
  {
    text: 'We sourced coffee beans and chillies in a mixed shipment. HUDA EXIM handled everything professionally. Will definitely continue our business relationship.',
    author: 'Sarah Thompson',
    role: 'Spice Importer',
    country: 'United States',
    flag: '🇺🇸',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current,   setCurrent]   = useState(0);
  const [animating, setAnimating] = useState(false);
  const { ref, isVisible } = useScrollAnimation();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (dir: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
      setAnimating(false);
    }, 200);
  };

  // Fixed: proper dependency array prevents infinite interval re-registration
  useEffect(() => {
    intervalRef.current = setInterval(() => go(1), 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const t = testimonials[current];

  return (
    <section className="py-24"
      style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Client Feedback</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            What <span className="text-gradient-gold">Buyers Say</span>
          </h2>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {/* Testimonial card */}
          <div className="relative p-10 lg:p-14 text-center rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(8,12,32,0.9) 0%, rgba(7,11,28,0.98) 100%)',
              border: '1px solid rgba(245,158,11,0.15)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.4), 0 0 40px rgba(245,158,11,0.05)',
            }}
          >
            {/* Background glow */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center top, rgba(245,158,11,0.04) 0%, transparent 60%)' }} />

            {/* Quote icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #fcd34d)', boxShadow: '0 0 30px rgba(245,158,11,0.3)' }}>
                <Quote className="w-8 h-8 text-dark-950" />
              </div>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>

            {/* Quote text */}
            <blockquote className={`text-white/70 text-lg lg:text-xl leading-relaxed italic mb-8 transition-all duration-200 ${
              animating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}>
              "{t.text}"
            </blockquote>

            {/* Divider */}
            <div className="mx-auto w-16 h-px mb-6"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), transparent)' }} />

            {/* Author */}
            <div className={`transition-all duration-200 ${animating ? 'opacity-0' : 'opacity-100'}`}>
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl">{t.flag}</span>
                <div className="text-left">
                  <p className="font-bold text-white">{t.author}</p>
                  <p className="text-white/40 text-sm">{t.role} · {t.country}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            {[[-1, 'left-4'], [1, 'right-4']].map(([dir, pos]) => (
              <button
                key={pos}
                onClick={() => go(Number(dir))}
                className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ [dir === -1 ? 'left' : 'right']: '1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,158,11,0.2)';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(245,158,11,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)';
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)';
                }}
              >
                {dir === -1
                  ? <ChevronLeft className="w-5 h-5 text-white" />
                  : <ChevronRight className="w-5 h-5 text-white" />
                }
              </button>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setAnimating(true); setTimeout(() => { setCurrent(i); setAnimating(false); }, 200); }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 28 : 8,
                  height: 8,
                  background: i === current
                    ? 'linear-gradient(135deg, #f59e0b, #fcd34d)'
                    : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
