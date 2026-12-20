import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp, Send, Sparkles, X } from 'lucide-react';
import {
  BRAND_ADDRESS,
  BRAND_EMAIL,
  BRAND_FACEBOOK_URL,
  BRAND_INSTAGRAM_URL,
  BRAND_NAME,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  formatAed,
  LOCALE_OPTIONS,
  PRODUCTS,
} from '../data/catalog';
import type { LocaleCode } from '../types';
import { LocaleFlagIcon, WhatsAppIcon } from './DiamondIcons';

interface FloatingToolsProps {
  localeCode: LocaleCode;
  onSelectLocale: (code: LocaleCode) => void;
  onQuickNavigate: (target: 'ready-to-ship' | 'rings' | 'lab-grown' | 'bespoke') => void;
}

interface ChatEntry {
  role: 'concierge' | 'visitor';
  text: string;
}

function searchCatalogMatches(q: string): string | null {
  const stopWords = new Set([
    'a', 'an', 'the', 'do', 'you', 'have', 'any', 'show', 'me', 'find', 'looking', 'for',
    'what', 'which', 'is', 'are', 'your', 'in', 'with', 'of', 'to', 'can', 'i', 'see', 'about',
    'tell', 'give', 'want', 'buy', 'need', 'some', 'please', 'options', 'pieces', 'piece', 'jewelry', 'jewellery',
  ]);
  const tokens = q
    .replace(/[^a-z0-9.\-\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !stopWords.has(t));

  if (tokens.length === 0) return null;

  const hasProductIntent = tokens.some((t) =>
    [
      'ring', 'rings', 'pendant', 'pendants', 'necklace', 'earring', 'earrings', 'stud', 'studs',
      'bracelet', 'bracelets', 'tennis', 'solitaire', 'halo', 'trilogy', 'pave', 'pavé',
      'baguette', 'toi', 'gemstone', 'round', 'oval', 'emerald', 'pear', 'radiant', 'princess',
      'marquise', 'heart', 'cushion', 'yellow', 'white', 'rose', 'platinum', 'gold', 'ready',
      'aurelia', 'lumina', 'celeste', 'solaire', 'seraphina', 'vespera', 'maison', 'elise', 'celine',
      'paloma', 'verona', 'noemi', 'diamond', 'diamonds',
    ].includes(t)
  );

  if (!hasProductIntent) return null;

  const scored = PRODUCTS.map((p) => {
    const hay = `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.caratLabel} ${p.availability} ${p.availableMetals.join(' ')} ${p.shortDescription}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (p.name.toLowerCase().includes(tok)) score += 4;
      if (p.shape.toLowerCase() === tok) score += 3;
      if (p.setting?.toLowerCase().includes(tok)) score += 3;
      if (p.category.toLowerCase().includes(tok)) score += 2;
      if (p.availableMetals.some((m) => m.toLowerCase().includes(tok))) score += 2;
      if (hay.includes(tok)) score += 1;
    }
    if (p.featuredGroup === 'ready-to-ship' && q.includes('ready')) score += 4;
    if (p.featuredGroup !== 'collection') score += 1; // lightly prefer featured pieces
    return { p, score };
  })
    .filter((entry) => entry.score >= Math.min(3, tokens.length + 1))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) return null;

  const lines = scored.map(
    ({ p }) =>
      `• ${p.name} — ${p.origin} ${p.shape}${p.setting ? ` ${p.setting}` : ''}, ${p.caratLabel}, ${formatAed(p.priceAed)} (${p.availability})`
  );
  return `Here are matching pieces from ${BRAND_NAME}:\n${lines.join('\n')}\nUse the Search bar or Collection filters to inspect photos, select metal tones, or open Quick View.`;
}

function answerConciergeQuestion(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|salaam|hola)\b/.test(q) && q.split(/\s+/).length <= 4) {
    return `Hello and welcome to ${BRAND_NAME}! I'm your Jewellery Concierge. I can help you find specific rings or jewellery, book a private appointment in Miami, check ring sizing & care tips, compare Natural vs. Lab-Grown diamonds, or explain our bespoke process and insured delivery. What are you looking for today?`;
  }

  if (q.includes('appointment') || q.includes('book') || q.includes('schedule') || q.includes('consult') || q.includes('viewing') || q.includes('private visit') || q.includes('meet')) {
    return `To book a private consultation or viewing at ${BRAND_NAME} (${BRAND_ADDRESS}):\n• Call or WhatsApp: ${BRAND_PHONE_DISPLAY}\n• Email: ${BRAND_EMAIL}\nYou can also share your design preferences directly in our Bespoke Atelier enquiry form on the homepage. Both in-showroom and remote WhatsApp video viewings are available.`;
  }

  if (q.includes('size') || q.includes('sizing') || q.includes('resize') || q.includes('fit') || q.includes('measure') || q.includes('finger') || q.includes('length') || q.includes('chain')) {
    return `Our rings are offered in standard EU sizes 48, 50, 52, 54, 56, and 58 (selectable on each product page). Chain and bracelet lengths are confirmed prior to dispatch.\nIf you need resizing advice or a custom fit, message ${BRAND_NAME} on WhatsApp at ${BRAND_PHONE_DISPLAY} or email ${BRAND_EMAIL}—most rings can be sized carefully after individual inspection.`;
  }

  if (q.includes('care') || q.includes('clean') || q.includes('polish') || q.includes('store') || q.includes('storage') || q.includes('maintain') || q.includes('tarnish') || q.includes('wash') || q.includes('ultrasonic')) {
    return `Diamond & metal care tips from ${BRAND_NAME}:\n• Cleaning: Soak briefly in warm water with mild dish soap, brush gently behind the setting with a soft toothbrush, rinse, and pat dry with a lint-free cloth.\n• Wear: Remove rings during heavy exercise, swimming, or harsh cleaning chemicals.\n• Storage: Keep each piece separated in a soft-lined box or pouch to prevent scratches.\n• Salon checks: Contact us on ${BRAND_PHONE_DISPLAY} anytime for prong inspection and professional polishing guidance.`;
  }

  if (q.includes('address') || q.includes('where') || q.includes('location') || q.includes('miami') || q.includes('visit') || q.includes('boutique') || q.includes('store') || q.includes('showroom') || q.includes('hours') || q.includes('open')) {
    return `${BRAND_NAME} Showroom:\n• Address: ${BRAND_ADDRESS}\n• Phone / WhatsApp: ${BRAND_PHONE_DISPLAY}\n• Email: ${BRAND_EMAIL}\nPlease call or message us on WhatsApp to confirm viewing hours or schedule a private appointment.`;
  }

  if (q.includes('instagram') || q.includes('ig') || q.includes('insta')) {
    return `Follow ${BRAND_NAME} on Instagram for new arrivals and custom work: ${BRAND_INSTAGRAM_URL}`;
  }

  if (q.includes('facebook') || q.includes('fb')) {
    return `Follow ${BRAND_NAME} on Facebook: ${BRAND_FACEBOOK_URL}`;
  }

  if (q.includes('social')) {
    return `Connect with ${BRAND_NAME}:\n• Instagram: ${BRAND_INSTAGRAM_URL}\n• Facebook: ${BRAND_FACEBOOK_URL}\n• WhatsApp: ${BRAND_PHONE_DISPLAY}`;
  }

  if (q.includes('contact') || q.includes('phone') || q.includes('call') || q.includes('whatsapp') || q.includes('number') || q.includes('email') || q.includes('reach')) {
    return `Reach ${BRAND_NAME} directly:\n• Phone / WhatsApp: ${BRAND_PHONE_DISPLAY}\n• Email: ${BRAND_EMAIL}\n• Address: ${BRAND_ADDRESS}\n• Instagram: @getacarat\n• Facebook: facebook.com/getacarat`;
  }

  if (q.includes('bespoke') || q.includes('custom') || q.includes('cad') || q.includes('commission') || q.includes('made for you') || q.includes('design my') || q.includes('redesign')) {
    return `Our Bespoke Atelier follows 4 steps:\n1. Personal Consultation (share your style, shape & metal)\n2. 3D CAD Design renderings\n3. Handcrafted Creation\n4. Final Presentation in luxury packaging.\nScroll to "One of a Kind. Made for You." and click "Show Enquiry Form" or message us on WhatsApp (${BRAND_PHONE_DISPLAY}).`;
  }

  if (q.includes('ship') || q.includes('deliver') || q.includes('dispatch') || q.includes('timeline') || q.includes('how long') || q.includes('track') || q.includes('package')) {
    return `${BRAND_NAME} provides complimentary insured delivery on eligible orders in protective presentation packaging. Ready-to-Ship rings are prepared for prompt dispatch; Made-to-Order and bespoke timelines are confirmed at consultation. Contact ${BRAND_PHONE_DISPLAY} for your exact timeline.`;
  }

  if (q.includes('return') || q.includes('refund') || q.includes('exchange') || q.includes('warranty') || q.includes('policy') || q.includes('payment') || q.includes('checkout')) {
    return `For returns, exchanges, or resizing requests, please contact ${BRAND_NAME} directly at ${BRAND_PHONE_DISPLAY} or ${BRAND_EMAIL}. Custom CAD commissions are reviewed individually. Note: online checkout on this storefront operates in preview mode—final orders and payment methods are confirmed directly with our team.`;
  }

  if (q.includes('certif') || q.includes('gia') || q.includes('igi') || q.includes('grading') || q.includes('4c') || q.includes('clarity') || q.includes('color') || q.includes('colour') || q.includes('authent')) {
    return `Every diamond inquiry includes grading confirmation (Cut, Color, Clarity, Carat) and applicable certification documentation prior to final confirmation. Message ${BRAND_PHONE_DISPLAY} with the name of any piece to request its stone details.`;
  }

  if (q.includes('lab') || q.includes('natural') || q.includes('difference') || q.includes('ethical') || q.includes('origin')) {
    return `Both Natural and Lab-Grown diamonds share the same visual brilliance, hardness, and chemistry. Lab-grown options offer modern value and accessibility across selected styles. Use the Natural | Lab Grown toggle on the homepage or inside the Collection filters to compare.`;
  }

  // Try live product-aware search across all 112 items
  const catalogReply = searchCatalogMatches(q);
  if (catalogReply) {
    return catalogReply;
  }

  if (q.includes('carat') || q.includes('ct') || q.includes('weight') || q.includes('price') || q.includes('cost') || q.includes('budget') || q.includes('how much') || q.includes('afford')) {
    return `Filter any collection by carat weight (0.5 CT, 0.75 CT, 1.0 CT, 1.2 CT, 1.5 CT, 2.0 CT, 2.5 CT, 3.0+ CT) and price range from the toolbar or Filters drawer. Featured pieces start from AED 14,200—message ${BRAND_PHONE_DISPLAY} for custom quotes.`;
  }

  if (q.includes('shape') || q.includes('cut')) {
    return `We feature 9 diamond cuts (5 curated pieces each): Round, Oval, Emerald, Pear, Radiant, Princess, Marquise, Heart, and Cushion. Ask about any shape (e.g. "show oval halo rings") or explore "Every Shape Has Its Own Story" on the homepage.`;
  }

  if (q.includes('metal')) {
    return `Our pieces are offered in Platinum, 18K Yellow Gold, 18K White Gold, and 18K Rose Gold depending on design. Ask about any metal tone (e.g. "rose gold ring") or choose your metal right inside Quick View.`;
  }

  if (q.includes('thank')) {
    return `You're very welcome! Reach ${BRAND_NAME} anytime on WhatsApp (${BRAND_PHONE_DISPLAY}) or email ${BRAND_EMAIL} for personal guidance.`;
  }

  if (q.includes('who are you') || q.includes('help') || q.includes('what can you')) {
    return `I'm the ${BRAND_NAME} Jewellery Concierge. Try asking:\n• "Show me oval halo rings"\n• "Rose gold ready to ship"\n• "How do I book an appointment?"\n• "Ring sizing and care tips"\n• "Natural vs lab grown"\n• "Bespoke design process"\n• "Shipping, returns, or Miami address"`;
  }

  return `I'd be happy to help with ${BRAND_NAME}'s rings, pendants, earrings, bracelets, appointments, ring sizing & care, bespoke designs, shipping, returns, or store details. Try asking about a style (like "emerald trilogy" or "yellow gold solitaire"), or reach us directly at ${BRAND_PHONE_DISPLAY}.`;
}

export function FloatingTools({ localeCode, onSelectLocale, onQuickNavigate }: FloatingToolsProps) {
  const [localeOpen, setLocaleOpen] = useState(false);
  const [currencyNote, setCurrencyNote] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      role: 'concierge',
      text: `Welcome to ${BRAND_NAME}! Ask me about specific rings or jewellery, appointments, sizing & care, Natural vs. Lab-Grown diamonds, bespoke commissions, shipping, returns, or our Miami showroom.`,
    },
  ]);

  const localeRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentLocale = LOCALE_OPTIONS.find((l) => l.code === localeCode) ?? LOCALE_OPTIONS[0];

  const scrollChatToBottom = () => {
    window.requestAnimationFrame(() => {
      const el = messagesContainerRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  };

  useEffect(() => {
    if (chatOpen) {
      scrollChatToBottom();
    }
  }, [messages, chatOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocaleOpen(false);
        setChatOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleLocalePick = (code: LocaleCode) => {
    const chosen = LOCALE_OPTIONS.find((l) => l.code === code);
    onSelectLocale(code);
    setLocaleOpen(false);
    if (chosen && chosen.currency !== 'AED') {
      setCurrencyNote(`Live ${chosen.currency} rates are unavailable; prices remain in AED.`);
      window.setTimeout(() => setCurrencyNote(null), 4200);
    } else {
      setCurrencyNote(null);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const text = draft.trim();
    setMessages((prev) => [
      ...prev,
      { role: 'visitor', text },
      { role: 'concierge', text: answerConciergeQuestion(text) },
    ]);
    setDraft('');
    scrollChatToBottom();
  };

  return (
    <>
      {/* SECTION 17.F — BOTTOM-LEFT FLOATING LANGUAGE / CURRENCY SWITCHER */}
      <div ref={localeRef} className="fixed z-30 floating-bottom-left">
        {currencyNote && (
          <div className="mb-2 max-w-[260px] rounded-xl bg-[#2C221E] text-[#F8F5EF] px-3 py-2 text-[11.5px] leading-snug shadow-md rgd-enter">
            {currencyNote}
          </div>
        )}

        {localeOpen && (
          <div
            role="menu"
            aria-label="Language and currency options"
            className="mb-2 w-[176px] rounded-xl bg-[#FFFFFF] border border-[#DED4C5] shadow-lg overflow-hidden py-1 rgd-enter"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = opt.code === localeCode;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitem"
                  onClick={() => handleLocalePick(opt.code)}
                  className={`w-full px-3 py-2 flex items-center gap-2 text-left text-[12px] transition-colors ${
                    active ? 'bg-[#EAE2D6] text-[#2C221E] font-medium' : 'text-[#2C221E] hover:bg-[#F3EDE2]'
                  }`}
                >
                  <LocaleFlagIcon flag={opt.flag} />
                  <span className="truncate">{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setLocaleOpen((v) => !v)}
          aria-expanded={localeOpen}
          aria-haspopup="menu"
          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-full bg-[#FFFFFF] border border-[#DED4C5] shadow-md text-[11.5px] font-medium text-[#2C221E] hover:bg-[#F8F5EF] transition-colors whitespace-nowrap"
        >
          <LocaleFlagIcon flag={currentLocale.flag} />
          <span>{currentLocale.label}</span>
          <ArrowUp
            className={`w-3.5 h-3.5 text-[#6E6159] transition-transform duration-150 ${localeOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* SECTION 17.G & 17.H — BOTTOM-RIGHT VERTICAL STACK: JEWELLERY CONCIERGE ABOVE WHATSAPP */}
      <div className="fixed z-30 floating-bottom-right flex flex-col items-end gap-2.5">
        {chatOpen && (
          <div
            role="dialog"
            aria-label="Jewellery Concierge chat"
            className="w-[min(92vw,340px)] max-h-[min(65dvh,440px)] flex flex-col rounded-2xl bg-[#F8F5EF] border border-[#DED4C5] shadow-xl overflow-hidden rgd-enter"
          >
            <div className="bg-[#2C221E] text-[#F8F5EF] px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div>
                <p className="font-serif text-[18px] leading-none">Jewellery Concierge</p>
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#C6A46A] mt-1">
                  {BRAND_NAME} · Miami
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close concierge panel"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#EAE2D6] hover:bg-[#382B25]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-2.5 min-h-[120px] max-h-[260px]"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl px-3 py-2 text-[12.5px] leading-relaxed whitespace-pre-line break-words ${
                    m.role === 'concierge'
                      ? 'bg-[#EAE2D6] text-[#2C221E] me-4'
                      : 'bg-[#2C221E] text-[#F8F5EF] ms-6'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="px-3.5 pb-2 pt-1 flex flex-wrap gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onQuickNavigate('ready-to-ship');
                  setChatOpen(false);
                }}
                className="text-[10.5px] px-2.5 py-1 rounded-full border border-[#D8CDBC] bg-[#F3EDE2] text-[#2C221E] hover:border-[#C6A46A]"
              >
                Ready to Ship
              </button>
              <button
                type="button"
                onClick={() => {
                  onQuickNavigate('lab-grown');
                  setChatOpen(false);
                }}
                className="text-[10.5px] px-2.5 py-1 rounded-full border border-[#D8CDBC] bg-[#F3EDE2] text-[#2C221E] hover:border-[#C6A46A]"
              >
                Lab Grown
              </button>
              <button
                type="button"
                onClick={() => {
                  onQuickNavigate('bespoke');
                  setChatOpen(false);
                }}
                className="text-[10.5px] px-2.5 py-1 rounded-full border border-[#D8CDBC] bg-[#F3EDE2] text-[#2C221E] hover:border-[#C6A46A]"
              >
                Bespoke Process
              </button>
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-2.5 border-t border-[#E2D8C9] flex items-center gap-2 bg-[#F3EDE2] shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onFocus={scrollChatToBottom}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about rings, sizing, visits..."
                className="flex-1 h-9 px-3 rounded-full bg-[#F8F5EF] border border-[#D8CDBC] text-[16px] md:text-[12.5px] text-[#2C221E] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#2C221E] text-[#F8F5EF] flex items-center justify-center shrink-0 hover:bg-[#382B25]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* Jewellery Concierge circular button (46px, Deep Espresso) */}
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          aria-label="Open Jewellery Concierge"
          aria-expanded={chatOpen}
          className="w-[46px] h-[46px] rounded-full bg-[#2C221E] text-[#C6A46A] border border-[#C6A46A]/40 shadow-lg flex items-center justify-center hover:bg-[#382B25] transition-colors shrink-0"
        >
          <Sparkles className="w-5 h-5" strokeWidth={1.7} />
        </button>

        {/* WhatsApp circular button (46px, Original WhatsApp Green #25D366) */}
        <a
          href={BRAND_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-[46px] h-[46px] rounded-full bg-[#25D366] text-[#FFFFFF] shadow-lg flex items-center justify-center hover:bg-[#1EBE5B] transition-colors shrink-0"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>
      </div>
    </>
  );
}
