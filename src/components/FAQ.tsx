import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: 'What is the minimum order quantity for export?',
    a: 'Our minimum order quantity starts at 1 metric ton (MT) for most products. However, for bulk orders exceeding 5 MT, we offer preferential pricing and dedicated account support. Coffee beans have a minimum of 500kg.',
  },
  {
    q: 'Which countries does HUDA EXIM export to?',
    a: 'We actively ship to USA, UK, UAE, Saudi Arabia, European Union countries, Canada, Singapore, Australia, Netherlands, and several other global markets. Contact us for specific country inquiries.',
  },
  {
    q: 'What payment terms do you accept?',
    a: 'We accept T/T (Telegraphic Transfer), Letter of Credit (LC), and advance payment arrangements for new buyers. Flexible terms can be discussed for established relationships.',
  },
  {
    q: 'Do you provide product samples before ordering?',
    a: 'Yes, we offer sample shipments for quality assessment. Sample courier costs are typically borne by the buyer. Contact us to arrange samples for your evaluation.',
  },
  {
    q: 'What packaging options are available?',
    a: 'We offer standard PP/HDPE bags (5kg, 10kg, 25kg, 50kg), vacuum-sealed retail packs, bulk FIBC bags, custom branded private label packaging, and specialized packaging (GrainPro for coffee) based on buyer specifications.',
  },
  {
    q: 'What documentation does HUDA EXIM provide with each shipment?',
    a: 'We provide Commercial Invoice, Packing List, Bill of Lading/Airway Bill, Certificate of Origin, Phytosanitary Certificate, and Analysis Certificate (COA). Additional documents per buyer country requirements can be arranged.',
  },
  {
    q: 'How long does shipment take to reach the destination?',
    a: 'Sea freight transit times: UAE/Saudi Arabia (12–18 days), UK/Europe (20–28 days), USA/Canada (25–35 days), Singapore/Australia (15–22 days). Air freight is available for urgent orders.',
  },
  {
    q: 'Is HUDA EXIM APEDA registered and government approved?',
    a: 'Yes, HUDA EXIM is fully registered with APEDA (Agricultural and Processed Food Products Export Development Authority), holds a valid IEC (Import Export Code) from DGFT, FSSAI license, and active GSTIN — meeting all Indian government export compliance requirements.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{ border: `1px solid ${open ? 'rgba(245,158,11,0.25)' : 'rgba(255,255,255,0.07)'}` }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors duration-200"
        style={{ background: open ? 'rgba(245,158,11,0.05)' : 'rgba(255,255,255,0.02)' }}
        onMouseEnter={e => {
          if (!open) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)';
        }}
        onMouseLeave={e => {
          if (!open) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.02)';
        }}
      >
        <span className="font-semibold text-white/85 text-sm sm:text-base leading-snug">{q}</span>
        <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
          open ? 'text-dark-950' : 'text-white/40'
        }`}
          style={{ background: open ? 'linear-gradient(135deg, #f59e0b, #fcd34d)' : 'rgba(255,255,255,0.08)' }}>
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <p className="px-5 pb-5 text-white/50 text-sm leading-relaxed"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24"
      style={{ background: 'linear-gradient(180deg, #03050e 0%, #070b1c 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">Common Questions</div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base">
            Everything global buyers need to know before placing an order with us.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`space-y-3 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {faqs.map((faq) => <FAQItem key={faq.q} {...faq} />)}
        </div>

        {/* Still have questions */}
        <div className="mt-10 text-center">
          <p className="text-white/40 text-sm mb-3">Still have questions? We're happy to help.</p>
          <a href="#contact" className="btn-primary inline-flex">
            Contact Our Export Team
          </a>
        </div>
      </div>
    </section>
  );
}
