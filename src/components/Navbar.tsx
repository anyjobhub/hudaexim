import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, Zap } from 'lucide-react';

const products = [
  { name: 'Dry Red Chillies',        href: '#products', emoji: '🌶️' },
  { name: 'Dehydrated Onion Flakes', href: '#products', emoji: '🧅' },
  { name: 'Coffee Beans',            href: '#products', emoji: '☕' },
];

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Why Us',     href: '#why-us' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Markets',    href: '#markets' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled,            setScrolled]            = useState(false);
  const [mobileOpen,          setMobileOpen]          = useState(false);
  const [productsOpen,        setProductsOpen]        = useState(false);
  const [mobileProductsOpen,  setMobileProductsOpen]  = useState(false);
  const [activeSection,       setActiveSection]       = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sectionIds = ['home', 'about', 'products', 'why-us', 'certifications', 'markets', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  };

  const isActive = (href: string) => {
    const id = href.replace('#', '');
    return activeSection === id;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'glass-dark shadow-2xl border-b border-white/5'
        : 'bg-transparent'
    }`}>
      {/* Progress bar */}
      {scrolled && (
        <div className="absolute top-0 left-0 right-0 h-px progress-bar opacity-60" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500 to-gold-300 rounded-xl opacity-20 blur-sm group-hover:opacity-40 transition-opacity duration-300" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-300 rounded-xl flex items-center justify-center shadow-gold">
                <Globe className="w-5 h-5 text-dark-950" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-outfit text-xl font-bold text-white tracking-wider">HUDA</span>
                <span className="font-outfit text-xl font-bold text-gradient-gold tracking-wider">EXIM</span>
              </div>
              <p className="text-[9px] text-amber-500/70 tracking-[0.25em] uppercase leading-none font-medium">
                Global Trade Partner
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 1).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 tracking-wide ${
                  isActive(link.href)
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 tracking-wide ${
                activeSection === 'products'
                  ? 'text-amber-400 bg-amber-500/10'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}>
                Products
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-xl overflow-hidden transition-all duration-200 ${
                productsOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
                style={{ background: 'rgba(7,11,28,0.95)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 20px rgba(245,158,11,0.1)' }}
              >
                {products.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-amber-400 hover:bg-amber-500/8 transition-all duration-150"
                  >
                    <span className="text-base">{p.emoji}</span>
                    {p.name}
                  </a>
                ))}
              </div>
            </div>

            {navLinks.slice(1).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 tracking-wide ${
                  isActive(link.href)
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/918340885853?text=Hello%20HUDA%20EXIM!%20I%20am%20interested%20in%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#25D366] border border-[#25D366]/30 bg-[#25D366]/8 hover:bg-[#25D366]/15 transition-all duration-200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
              WhatsApp
            </a>
            <a
              href="#contact"
              className="btn-primary flex items-center gap-1.5 py-2.5 px-5 text-xs"
            >
              <Zap className="w-3.5 h-3.5" />
              Get Free Quote
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
        mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}
        style={{ background: 'rgba(7,11,28,0.97)', backdropFilter: 'blur(24px)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.slice(0, 1).map((link) => (
            <a key={link.label} href={link.href} onClick={handleNavClick}
              className="block px-4 py-3 text-white/80 hover:text-amber-400 font-medium text-sm rounded-xl hover:bg-amber-500/8 transition-all">
              {link.label}
            </a>
          ))}

          <div>
            <button
              onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
              className="flex items-center justify-between w-full px-4 py-3 text-white/80 font-medium text-sm rounded-xl hover:bg-white/5"
            >
              Products
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileProductsOpen && (
              <div className="ml-4 mt-1 space-y-1">
                {products.map((p) => (
                  <a key={p.name} href={p.href} onClick={handleNavClick}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-amber-500/70 hover:text-amber-400 rounded-lg">
                    <span>{p.emoji}</span>{p.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <a key={link.label} href={link.href} onClick={handleNavClick}
              className="block px-4 py-3 text-white/80 hover:text-amber-400 font-medium text-sm rounded-xl hover:bg-amber-500/8 transition-all">
              {link.label}
            </a>
          ))}

          <div className="pt-3 space-y-2">
            <a href="#contact" onClick={handleNavClick}
              className="btn-primary block w-full text-center py-3">
              Get Free Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
