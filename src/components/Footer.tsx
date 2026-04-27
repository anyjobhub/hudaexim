import { Globe, Linkedin, Facebook, Twitter, ArrowRight, Mail, Phone, Instagram } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin,  href: 'https://www.linkedin.com/company/hudaexim', label: 'LinkedIn',  color: '#0a66c2' },
  { icon: Facebook,  href: 'https://www.facebook.com/hudaexim',          label: 'Facebook',  color: '#1877f2' },
  { icon: Twitter,   href: 'https://twitter.com/hudaexim',               label: 'Twitter',   color: '#1da1f2' },
  { icon: Instagram, href: 'https://www.instagram.com/hudaexim',         label: 'Instagram', color: '#e1306c' },
];

const quickLinks = [
  { label: 'Home',              href: '#home' },
  { label: 'About Us',          href: '#about' },
  { label: 'Our Products',      href: '#products' },
  { label: 'Why Choose Us',     href: '#why-us' },
  { label: 'Certifications',    href: '#certifications' },
  { label: 'Export Markets',    href: '#markets' },
  { label: 'Contact',           href: '#contact' },
];

const productLinks = [
  'Dry Red Chillies',
  'Dehydrated Onion Flakes',
  'Coffee Beans',
];

const certBadges = ['APEDA', 'IEC', 'FSSAI', 'GSTIN'];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#03050e' }}>
      {/* ── CTA Banner ── */}
      <div style={{ background: 'linear-gradient(90deg, #f59e0b, #fcd34d, #f59e0b)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-outfit font-bold text-dark-950 text-lg">Ready to source premium agro products from India?</p>
            <p className="text-dark-950/60 text-sm">Get a competitive export quotation within 24 hours. Zero obligation.</p>
          </div>
          <a href="#contact"
            className="flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-200"
            style={{ background: '#03050e', color: '#f59e0b' }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#070b1c'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#03050e'; }}
          >
            Get Free Quote <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #fcd34d)', boxShadow: '0 0 20px rgba(245,158,11,0.2)' }}>
                <Globe className="w-5 h-5 text-dark-950" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-outfit text-xl font-bold text-white">HUDA</span>
                  <span className="font-outfit text-xl font-bold text-gradient-gold">EXIM</span>
                </div>
                <p className="text-[9px] text-amber-500/60 tracking-[0.2em] uppercase leading-none">Global Trade Partner</p>
              </div>
            </div>

            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-5">
              APEDA-registered Indian agro commodity exporter. Supplying premium Dry Red Chillies, Dehydrated Onion Flakes, and Coffee Beans to buyers worldwide.
            </p>

            {/* Contact info */}
            <div className="space-y-2.5 mb-5">
              <a href="mailto:contact@hudaexim.com"
                className="flex items-center gap-2 text-white/40 hover:text-amber-400 text-sm transition-colors duration-200">
                <Mail className="w-4 h-4" />
                contact@hudaexim.com
              </a>
              <a href="tel:+918340885853"
                className="flex items-center gap-2 text-white/40 hover:text-amber-400 text-sm transition-colors duration-200">
                <Phone className="w-4 h-4" />
                +91 83408 85853
              </a>
            </div>

            {/* Cert badges */}
            <div className="flex flex-wrap gap-2">
              {certBadges.map((cert) => (
                <a key={cert} href="#certifications"
                  className="px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200"
                  style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(245,158,11,0.2)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,158,11,0.4)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(245,158,11,0.1)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,158,11,0.2)';
                  }}
                >
                  ✓ {cert}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-5">Quick Links</p>
            <div className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <a key={label} href={href}
                  className="block text-white/40 hover:text-amber-400 text-sm transition-all duration-200 hover:translate-x-1 transform">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Products + Social */}
          <div>
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-5">Products</p>
            <div className="space-y-2.5 mb-8">
              {productLinks.map((product) => (
                <a key={product} href="#products"
                  className="block text-white/40 hover:text-amber-400 text-sm transition-colors duration-200">
                  {product}
                </a>
              ))}
            </div>

            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">Follow Us</p>
            <div className="flex gap-2.5">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/40 transition-all duration-200"
                  style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = `${color}20`;
                    el.style.borderColor = `${color}40`;
                    el.style.color = color;
                    el.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = 'rgba(255,255,255,0.04)';
                    el.style.borderColor = 'rgba(255,255,255,0.08)';
                    el.style.color = 'rgba(255,255,255,0.4)';
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-white/25 text-xs">
            © {year} HUDA EXIM. All rights reserved. Andhra Pradesh, India.
          </p>
          <p className="text-white/15 text-xs">
            Premium Agro Exporter · Import Export Code (IEC) · Global Trade
          </p>
        </div>
      </div>
    </footer>
  );
}
