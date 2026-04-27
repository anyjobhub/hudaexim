import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import emailjs from '@emailjs/browser';

// ── EmailJS Configuration ──────────────────────────────────────────────────
// 1. Sign up at https://www.emailjs.com (free plan: 200 emails/month)
// 2. Create a service (Gmail, Outlook, etc.) → copy Service ID
// 3. Create a template with these variables: {{from_name}}, {{company}},
//    {{email}}, {{phone}}, {{country}}, {{product}}, {{quantity}}, {{message}}
// 4. Copy your Public Key from Account → API Keys
// 5. Add to .env:  VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY';

const products = ['Dry Red Chillies', 'Dehydrated Onion Flakes', 'Coffee Beans', 'Mixed Shipment', 'Other'];

const countries = [
  'United States', 'United Kingdom', 'United Arab Emirates', 'Saudi Arabia',
  'Germany', 'France', 'Canada', 'Singapore', 'Australia', 'Netherlands',
  'South Africa', 'Malaysia', 'Philippines', 'Bangladesh', 'Sri Lanka', 'Other',
];

type FormState = {
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  message: string;
  contactMethod: string;
};

const defaultForm: FormState = {
  name: '', company: '', country: '', email: '', phone: '',
  product: '', quantity: '', message: '', contactMethod: 'email',
};

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'D.No 2-1, Lagadapadu Village,\nPedakurapadu Mandal,\nPalnadu Dist, 522402\nAndhra Pradesh, India',
    color: '#f59e0b',
    href: 'https://maps.google.com/?q=Lagadapadu+Andhra+Pradesh',
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '+91 83408 85853',
    color: '#22c55e',
    href: 'tel:+918340885853',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@hudaexim.com',
    color: '#38bdf8',
    href: 'mailto:contact@hudaexim.com',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Sat\n9:00 AM – 7:00 PM IST',
    color: '#e07b2a',
    href: null,
  },
];

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [status,    setStatus]    = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [form,      setForm]      = useState<FormState>(defaultForm);
  const [errorMsg,  setErrorMsg]  = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:      form.name,
          company:        form.company,
          email:          form.email,
          phone:          form.phone,
          country:        form.country,
          product:        form.product,
          quantity:       form.quantity,
          message:        form.message,
          contact_method: form.contactMethod,
          reply_to:       form.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(defaultForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setErrorMsg('Failed to send message. Please email us directly at contact@hudaexim.com or call +91 83408 85853.');
    }
  };

  const inputClass = 'input-dark';
  const labelClass = 'block text-xs font-bold text-white/50 uppercase tracking-widest mb-2';

  return (
    <section id="contact" className="py-24"
      style={{ background: 'linear-gradient(180deg, #070b1c 0%, #03050e 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">
            <Zap className="w-3.5 h-3.5" /> Get In Touch
          </div>
          <h2 className="font-outfit text-4xl lg:text-5xl font-black text-white mb-4">
            Send Us an <span className="text-gradient-gold">Inquiry</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Our export team responds with a tailored quotation within 24 business hours — guaranteed.
          </p>
          <div className="mt-5 mx-auto w-24 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }} />
        </div>

        <div
          ref={ref}
          className={`grid lg:grid-cols-5 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* ── Info Panel ── */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-3xl p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(8,12,32,0.95) 0%, rgba(7,11,28,1) 100%)',
                border: '1px solid rgba(245,158,11,0.15)',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(245,158,11,0.15)' }}>
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-outfit text-lg font-bold text-white">HUDA EXIM</h3>
                  <p className="text-white/40 text-xs">India's Trusted Agro Export Partner</p>
                </div>
              </div>

              <div className="my-6 h-px"
                style={{ background: 'linear-gradient(90deg, rgba(245,158,11,0.3), transparent)' }} />

              {/* Contact details */}
              <div className="space-y-5">
                {contactDetails.map(({ icon: Icon, label, value, color, href }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-sm text-white/80 hover:text-amber-400 transition-colors duration-200 whitespace-pre-line">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-white/80 whitespace-pre-line">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-6 h-px"
                style={{ background: 'linear-gradient(90deg, rgba(245,158,11,0.2), transparent)' }} />

              {/* Why contact us */}
              <div>
                <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">Why Buyers Choose Us</p>
                {['24hr response guarantee', 'Competitive bulk pricing', 'Export-ready documentation', 'Zero quality rejection track record'].map((item) => (
                  <div key={item} className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="text-white/55 text-xs">{item}</span>
                  </div>
                ))}
              </div>

              {/* Response badge */}
              <div className="mt-6 flex items-center gap-2 px-4 py-3 rounded-xl"
                style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                <Zap className="w-4 h-4 flex-shrink-0" style={{ color: '#22c55e' }} />
                <p className="text-xs font-semibold" style={{ color: '#22c55e' }}>
                  Response within 24 business hours — guaranteed
                </p>
              </div>
            </div>
          </div>

          {/* ── Form Panel ── */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl"
                style={{ background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                  style={{ background: 'rgba(16,185,129,0.12)' }}>
                  <CheckCircle2 className="w-10 h-10" style={{ color: '#22c55e' }} />
                </div>
                <h3 className="font-outfit text-2xl font-bold text-white mb-3">Inquiry Received!</h3>
                <p className="text-white/55 max-w-sm text-sm leading-relaxed">
                  Thank you for your interest in HUDA EXIM. Our export team will reach out within 24 business hours with your customized quotation.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 btn-outline"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl p-8 grid sm:grid-cols-2 gap-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(8,12,32,0.9) 0%, rgba(7,11,28,0.95) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {/* Name */}
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Your full name" required className={inputClass} />
                </div>

                {/* Company */}
                <div>
                  <label className={labelClass}>Company Name *</label>
                  <input type="text" name="company" value={form.company} onChange={handleChange}
                    placeholder="Your company" required className={inputClass} />
                </div>

                {/* Email */}
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@company.com" required className={inputClass} />
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass}>Phone / WhatsApp *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+1 234 567 8901" required className={inputClass} />
                </div>

                {/* Country */}
                <div>
                  <label className={labelClass}>Country *</label>
                  <select name="country" value={form.country} onChange={handleChange}
                    required className={inputClass} style={{ appearance: 'none' }}>
                    <option value="" disabled>Select your country</option>
                    {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className={labelClass}>Quantity Required</label>
                  <input type="text" name="quantity" value={form.quantity} onChange={handleChange}
                    placeholder="e.g. 5 MT or 2 containers" className={inputClass} />
                </div>

                {/* Product */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>Product Required *</label>
                  <select name="product" value={form.product} onChange={handleChange}
                    required className={inputClass} style={{ appearance: 'none' }}>
                    <option value="" disabled>Select a product</option>
                    {products.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                {/* Preferred contact */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>Preferred Contact Method</label>
                  <div className="flex gap-3">
                    {['email', 'whatsapp', 'phone'].map((method) => (
                      <label key={method} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={form.contactMethod === method}
                          onChange={handleChange}
                          className="accent-amber-500"
                        />
                        <span className="text-white/60 text-xs font-semibold capitalize">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label className={labelClass}>Message / Additional Details</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your requirement, packaging preference, destination port, or any questions..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error */}
                {status === 'error' && (
                  <div className="sm:col-span-2 px-4 py-3 rounded-xl text-xs text-red-300"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                    {errorMsg}
                  </div>
                )}

                {/* Submit */}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center gap-3 py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                  <p className="text-center text-white/25 text-xs mt-3">
                    We respond within 24 business hours. Your data is strictly confidential.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
