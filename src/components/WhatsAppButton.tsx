import { useState } from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const phone   = '918340885853';
  const message = encodeURIComponent(
    'Hello HUDA EXIM! I am interested in sourcing agro products from India. Please share more details.'
  );
  const waUrl = `https://wa.me/${phone}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip card */}
      {open && (
        <div className="rounded-2xl p-5 w-64 animate-in"
          style={{
            background: 'rgba(8,15,24,0.98)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(37,211,102,0.1)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: '#25D366' }}>
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">HUDA EXIM</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                  <p className="text-[10px] text-[#25D366]">Online now</p>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)}
              className="text-white/40 hover:text-white/70 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message bubble */}
          <div className="rounded-xl p-3 mb-4"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-xs text-white/70 leading-relaxed">
              Hello! 👋 Ready to source premium agro products from India?
              Chat with our export team for a quick quote.
            </p>
          </div>

          {/* Action buttons */}
          <div className="space-y-2">
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl font-bold text-sm text-white transition-all duration-200"
              style={{ background: '#25D366' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#20c35a'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#25D366'; }}
            >
              <MessageCircle className="w-4 h-4" />
              Start WhatsApp Chat
            </a>
            <a href="tel:+918340885853"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl font-semibold text-xs text-white/70 hover:text-white transition-colors duration-200"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Phone className="w-3.5 h-3.5" />
              Call +91 83408 85853
            </a>
          </div>
        </div>
      )}

      {/* WhatsApp FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="group relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{ background: '#25D366', boxShadow: '0 8px 30px rgba(37,211,102,0.4)' }}
        aria-label="WhatsApp Chat"
      >
        {/* Ping animation */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ background: '#25D366' }} />

        {/* Icon */}
        {open ? (
          <X className="w-6 h-6 text-white relative z-10" />
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-white relative z-10">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        )}
      </button>
    </div>
  );
}
