import { useState } from 'react';
import { X, Download, ArrowRight, CheckCircle2, Beaker, Package, Tag, FileText } from 'lucide-react';

export interface ProductSpec {
  id: number;
  name: string;
  emoji: string;
  tag: string;
  tagColor: string;
  image: string;
  shortDesc: string;
  grades: { name: string; desc: string }[];
  specs: { label: string; value: string }[];
  packaging: string[];
  certifications: string[];
  minOrder: string;
  shelfLife: string;
  origin: string;
  pdfName: string;
}

interface Props {
  product: ProductSpec;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<'specs' | 'grades' | 'packaging'>('specs');

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(2,4,8,0.90)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, #0c112a 0%, #0d1520 100%)',
          border: '1px solid rgba(245,158,11,0.2)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 60px rgba(245,158,11,0.08)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header image strip ── */}
        <div className="relative h-52 overflow-hidden rounded-t-3xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.55) saturate(0.9)' }}
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(7,11,28,0.3) 0%, rgba(7,11,28,0.9) 100%)' }} />

          {/* Tag */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: product.tagColor, color: '#03050e' }}>
            {product.tag}
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,158,11,0.3)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'; }}
          >
            <X className="w-4 h-4 text-white" />
          </button>

          {/* Title */}
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{product.emoji}</span>
              <h2 className="font-outfit text-2xl font-bold text-white">{product.name}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-amber-400/80">📍 Origin: {product.origin}</span>
              <span className="text-white/30 text-xs">·</span>
              <span className="text-xs text-amber-400/80">📦 Min Order: {product.minOrder}</span>
              <span className="text-white/30 text-xs">·</span>
              <span className="text-xs text-amber-400/80">⏳ Shelf Life: {product.shelfLife}</span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="p-6">
          <p className="text-white/60 text-sm leading-relaxed mb-6">{product.shortDesc}</p>

          {/* Tabs */}
          <div className="flex gap-1 mb-5 rounded-xl p-1"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            {(['specs', 'grades', 'packaging'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 capitalize ${
                  activeTab === tab
                    ? 'text-dark-950 font-bold'
                    : 'text-white/40 hover:text-white/70'
                }`}
                style={activeTab === tab ? { background: 'linear-gradient(135deg, #f59e0b, #fcd34d)' } : {}}
              >
                {tab === 'specs' && <Beaker className="w-3 h-3 inline mr-1" />}
                {tab === 'grades' && <Tag className="w-3 h-3 inline mr-1" />}
                {tab === 'packaging' && <Package className="w-3 h-3 inline mr-1" />}
                {tab}
              </button>
            ))}
          </div>

          {/* Specs Tab */}
          {activeTab === 'specs' && (
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
              {product.specs.map(({ label, value }, i) => (
                <div
                  key={label}
                  className="spec-row flex items-center justify-between px-5 py-3 transition-colors duration-150"
                  style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent', borderBottom: i < product.specs.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
                >
                  <span className="text-white/50 text-sm">{label}</span>
                  <span className="text-amber-400 text-sm font-semibold">{value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Grades Tab */}
          {activeTab === 'grades' && (
            <div className="space-y-3">
              {product.grades.map(({ name, desc }) => (
                <div key={name} className="flex gap-4 p-4 rounded-xl"
                  style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(245,158,11,0.15)' }}>
                    <Tag className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-gold-300 font-bold text-sm">{name}</p>
                    <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Packaging Tab */}
          {activeTab === 'packaging' && (
            <div className="space-y-3">
              {product.packaging.map((item) => (
                <div key={item} className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          <div className="mt-5">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-amber-500/50" /> Certifications & Standards
            </p>
            <div className="flex flex-wrap gap-2">
              {product.certifications.map((cert) => (
                <span key={cert} className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b' }}>
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#contact" onClick={onClose} className="btn-primary flex-1 justify-center">
              Request Quote
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`/${product.pdfName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex-1 justify-center"
            >
              <Download className="w-4 h-4" />
              Download Spec Sheet
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
