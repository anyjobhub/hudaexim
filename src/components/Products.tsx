import { useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProductModal, { ProductSpec } from './ProductModal';

const products: ProductSpec[] = [
  {
    id: 1,
    name: 'Dry Red Chillies',
    emoji: '🌶️',
    tag: 'Premium Grade',
    tagColor: 'linear-gradient(135deg, #f59e0b, #fcd34d)',
    image: '/chilli.png',
    shortDesc: 'Rich red color, strong aroma, export-grade sorting with multiple varieties. Harvested at peak ripeness for maximum color and heat retention, ideal for spice manufacturers, food processors, and bulk buyers worldwide.',
    grades: [
      { name: 'S4 Grade', desc: 'Long chillies with stem, 12–16 cm length, deep red color, 20,000–30,000 SHU heat units. Preferred for paprika and oleoresin extraction.' },
      { name: 'S5 Grade', desc: 'Medium-long, 10–13 cm, bright red, 40,000–50,000 SHU. Widely exported for retail spice blends and food processing.' },
      { name: 'S6 Grade', desc: 'Shorter, wrinkled, 7–10 cm, dark red, 60,000–80,000 SHU. Preferred for hot sauce manufacturing.' },
      { name: 'Teja (S17)', desc: 'Highly pungent, 20,000–30,000 ASTA color. Most in-demand variety for oleoresin and chili extract production.' },
      { name: 'Byadgi', desc: 'Low pungency, deep red, 80,000–100,000 ASTA color. Premium color variety for food color and paprika.' },
    ],
    specs: [
      { label: 'Moisture Content',  value: '≤ 12%' },
      { label: 'Color Value (ASTA)',value: '80–160 ASTA units' },
      { label: 'Admixture',         value: '≤ 2%' },
      { label: 'Broken Chillies',   value: '≤ 3%' },
      { label: 'Damaged/Shrivelled',value: '≤ 2%' },
      { label: 'Foreign Matter',    value: 'Nil' },
      { label: 'Capsaicin',         value: '0.1% – 0.5%' },
      { label: 'Pungency (SHU)',    value: '20,000 – 80,000' },
      { label: 'Shelf Life',        value: '12 months' },
    ],
    packaging: [
      'PP woven bags: 5 kg, 10 kg, 25 kg, 50 kg',
      'HDPE moisture-proof bags with inner liner',
      'Vacuum-sealed retail packs (100g, 200g, 500g)',
      'Custom branded private label packaging',
      'Bulk loose in container (FCL) on request',
      'Jute bags with moisture barrier for organic grade',
    ],
    certifications: ['APEDA', 'FSSAI', 'Phytosanitary Certificate', 'Certificate of Origin', 'COA (Lab Tested)'],
    minOrder: '1 Metric Ton',
    shelfLife: '12 Months',
    origin: 'Andhra Pradesh, India',
    pdfName: 'HUDA-EXIM-Dry-Red-Chillies-Spec-Sheet.html',
  },
  {
    id: 2,
    name: 'Dehydrated Onion Flakes',
    emoji: '🧅',
    tag: 'Export Favourite',
    tagColor: 'linear-gradient(135deg, #e07b2a, #f5a855)',
    image: '/onion.png',
    shortDesc: 'Long shelf life, natural flavor retention, and versatility make our dehydrated onion flakes a global favorite — widely used in spice blends, soups, ready meals, fast food, snacks, and bakery products.',
    grades: [
      { name: 'White Onion Flakes', desc: 'Size: 3×3mm to 5×5mm, color: white to light cream, moisture ≤6%. Premium for food retail and restaurant blends.' },
      { name: 'Pink/Red Onion Flakes', desc: 'Size: 3×5mm, pinkish color, stronger flavor profile. Preferred for seasoning mixes and marinades.' },
      { name: 'Onion Powder', desc: '80–100 mesh, moisture ≤5%. Highly soluble, used in fast food seasoning and marinade production.' },
      { name: 'Onion Granules', desc: '2×2mm granules, free-flowing, moisture ≤6%. Used in dry soup mixes and ready-to-cook products.' },
    ],
    specs: [
      { label: 'Moisture Content',  value: '≤ 6%' },
      { label: 'Ash Content',       value: '≤ 5%' },
      { label: 'Particle Size',     value: '3–5 mm flakes / 80–100 mesh powder' },
      { label: 'Sulfur Dioxide',    value: '≤ 100 ppm' },
      { label: 'Total Plate Count', value: '≤ 1,00,000 CFU/g' },
      { label: 'E. coli',           value: 'Absent in 1g' },
      { label: 'Salmonella',        value: 'Absent in 25g' },
      { label: 'Color',             value: 'White to Cream' },
      { label: 'Shelf Life',        value: '24 months' },
    ],
    packaging: [
      'PP woven bags: 10 kg, 25 kg with moisture barrier',
      'HDPE food-grade bags with inner liner',
      'Vacuum nitrogen-flushed pouches for retail',
      'Custom private label in 500g, 1kg packs',
      'Bulk 250kg big bags (FIBC) on request',
      'Custom moisture-proof packaging per buyer spec',
    ],
    certifications: ['APEDA', 'FSSAI', 'ISO 22000 Compliant', 'Halal', 'Certificate of Origin', 'COA'],
    minOrder: '1 Metric Ton',
    shelfLife: '24 Months',
    origin: 'Maharashtra & Rajasthan, India',
    pdfName: 'HUDA-EXIM-Dehydrated-Onion-Flakes-Spec-Sheet.html',
  },
  {
    id: 3,
    name: 'Coffee Beans',
    emoji: '☕',
    tag: 'Single Origin',
    tagColor: 'linear-gradient(135deg, #6f4e37, #a0724e)',
    image: '/coffee.png',
    shortDesc: 'Carefully sourced premium Indian coffee beans with rich aroma, deep flavor profile, and excellent cup quality. From South India\'s finest estates — available in multiple roast levels with export-grade traceability.',
    grades: [
      { name: 'Arabica AA Grade', desc: 'Screen size 18+, defect count ≤5 per 300g. High-altitude grown (1,000–1,500m), bright acidity, complex flavor notes.' },
      { name: 'Robusta Cherry', desc: 'Bold body, earthy notes, high caffeine content. Preferred for espresso blends and commercial roasters.' },
      { name: 'Monsoon Malabar AA', desc: 'Unique monsoon-treated beans with low acidity, full body, earthy and woody flavor. Specialty coffee segment.' },
      { name: 'Plantation A Grade', desc: 'Washed Arabica, mild and balanced. Consistent quality with clean cup profile. Suitable for filter coffee.' },
    ],
    specs: [
      { label: 'Moisture Content',  value: '≤ 12.5%' },
      { label: 'Water Activity',    value: '≤ 0.65 Aw' },
      { label: 'Screen Size',       value: '15, 16, 17, 18+ (as per grade)' },
      { label: 'Defect Count',      value: '≤ 5 per 300g (Grade AA)' },
      { label: 'Caffeine Content',  value: '0.8–2.7% (Arabica/Robusta)' },
      { label: 'Ochratoxin A',      value: '≤ 5 µg/kg (EU compliant)' },
      { label: 'Processing',        value: 'Washed / Natural / Honey / Monsoon' },
      { label: 'Cup Score (SCA)',   value: '82–88 points (Specialty grade)' },
      { label: 'Shelf Life',        value: '18–24 months (green beans)' },
    ],
    packaging: [
      'GrainPro / Ecotact hermetic bags (30, 60, 70 kg)',
      'Jute bags with GrainPro liner (60 kg standard)',
      'Vacuum-sealed retail packs (250g, 500g, 1kg)',
      'Private label specialty coffee pouches',
      'Full container load (FCL) with bulk bags on request',
      'Nitrogen-flushed roasted coffee packs',
    ],
    certifications: ['APEDA', 'FSSAI', 'Rain Forest Alliance eligible', 'Phytosanitary Certificate', 'COA', 'Certificate of Origin'],
    minOrder: '500 kg',
    shelfLife: '18–24 Months (Green)',
    origin: 'Coorg, Chikmagalur & Nilgiris, India',
    pdfName: 'HUDA-EXIM-Coffee-Beans-Spec-Sheet.html',
  },
];

function ProductCard({ product, delay }: { product: ProductSpec; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        ref={ref}
        className={`group relative flex flex-col rounded-3xl overflow-hidden transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{
          transitionDelay: `${delay}ms`,
          background: 'linear-gradient(145deg, rgba(8,12,32,0.9) 0%, rgba(7,11,28,0.95) 100%)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(245,158,11,0.3)';
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(245,158,11,0.08)';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
          (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        }}
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={product.image}
            alt={`Export grade ${product.name} from India — HUDA EXIM`}
            loading="lazy"
            width="800"
            height="600"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            style={{ filter: 'brightness(0.8) saturate(1.1)' }}
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(8,12,32,0.9) 100%)' }} />

          {/* Tag */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold text-dark-950"
            style={{ background: product.tagColor }}>
            {product.emoji} {product.tag}
          </div>

          {/* View Details overlay */}
          <button
            onClick={() => setShowModal(true)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
              style={{ background: 'rgba(245,158,11,0.85)', backdropFilter: 'blur(10px)' }}>
              <Eye className="w-4 h-4" />
              View Spec Sheet
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          <h3 className="font-outfit text-lg font-bold text-white mb-2">{product.name}</h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">{product.shortDesc}</p>

          {/* Quick specs */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            {[
              { l: 'Min Order', v: product.minOrder.split(' ')[0] + ' ' + product.minOrder.split(' ')[1] },
              { l: 'Shelf Life', v: product.shelfLife.split(' ')[0] },
              { l: 'Origin', v: product.origin.split(',')[0] },
            ].map(({ l, v }) => (
              <div key={l} className="p-2.5 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-amber-400 text-xs font-bold">{v}</p>
                <p className="text-white/35 text-[10px] mt-0.5">{l}</p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="divider-gold mb-4" />

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 flex-1 justify-center px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
              style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,158,11,0.2)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(245,158,11,0.5)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(245,158,11,0.1)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(245,158,11,0.25)';
              }}
            >
              <Eye className="w-3.5 h-3.5" /> Full Specs
            </button>
            <a
              href="#contact"
              className="flex items-center gap-2 flex-1 justify-center px-4 py-2.5 rounded-xl text-xs font-semibold text-dark-950 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #fcd34d)' }}
            >
              Request Quote <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom glow on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.5), transparent)' }} />
      </div>

      {showModal && <ProductModal product={product} onClose={() => setShowModal(false)} />}
    </>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-24" style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">What We Export</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="text-gradient-gold">Export Products</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Export-grade agro commodities sourced from India's finest growing regions with full spec transparency.
          </p>
          <div className="mt-5 mx-auto w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 100} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5 rounded-2xl"
            style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.18)' }}>
            <div className="text-left">
              <p className="text-white/80 text-sm font-semibold">Need custom specifications or a mixed shipment?</p>
              <p className="text-white/40 text-xs mt-0.5">We accommodate any product grade, packaging, or labelling requirement.</p>
            </div>
            <a href="#contact"
              className="btn-primary whitespace-nowrap flex items-center gap-2">
              Talk to Export Team <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
