import { useState } from 'react';
import { ChevronDown, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ADDRESS,
  BRAND_EMAIL,
  BRAND_EMAIL_MAILTO,
  BRAND_FACEBOOK_URL,
  BRAND_INSTAGRAM_URL,
  BRAND_NAME,
  BRAND_PHONE_DISPLAY,
  BRAND_PHONE_TEL,
  BRAND_WHATSAPP_URL,
} from '../data/catalog';
import type { Category, LegalPolicyKey } from '../types';
import { WhatsAppIcon } from './DiamondIcons';

interface FooterProps {
  onOpenCollection: (opts?: { category?: Category | 'all'; availability?: 'Ready to Ship' | 'all'; title?: string }) => void;
  onOpenSection: (sectionId: string) => void;
  onOpenWishlist: () => void;
  onOpenPolicy: (policy: LegalPolicyKey) => void;
}

export function Footer({ onOpenCollection, onOpenSection, onOpenWishlist, onOpenPolicy }: FooterProps) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const toggle = (key: string) => setOpenKey((prev) => (prev === key ? null : key));

  return (
    <footer className="w-full bg-[#2C221E] text-[#F8F5EF] pt-12 md:pt-16 pb-safe-floating">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] gap-8 md:gap-10 pb-10 border-b border-[#F8F5EF]/15">
          {/* Column 1: Brand info & social icons */}
          <div className="min-w-0 pr-0 md:pr-4">
            <p className="font-serif text-[23px] lg:text-[26px] font-medium text-[#F8F5EF] leading-tight break-words">
              GrtA<span className="text-[#C6A46A]">Carat</span>
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#EAE2D6]/85 max-w-[30ch]">
              Fine jewellery and diamonds in Miami, offering curated ready-to-ship designs and private bespoke consultations.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp GrtACarat"
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#EAE2D6] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GrtACarat on Instagram"
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#EAE2D6] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors shrink-0"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={BRAND_FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GrtACarat on Facebook"
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#EAE2D6] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors shrink-0"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={BRAND_EMAIL_MAILTO}
                aria-label="Email GrtACarat"
                className="w-9 h-9 rounded-full border border-[#F8F5EF]/25 flex items-center justify-center text-[#EAE2D6] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors shrink-0"
              >
                <Mail className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Column 2: Collections (Accordion on mobile) */}
          <div className="min-w-0 border-t border-[#F8F5EF]/15 pt-4 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggle('collections')}
              aria-expanded={openKey === 'collections'}
              className="w-full flex items-center justify-between md:cursor-default text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#C6A46A]"
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-4 h-4 md:hidden transition-transform duration-200 ${openKey === 'collections' ? 'rotate-180' : ''}`}
              />
            </button>
            <ul className={`mt-3 space-y-2.5 text-[13.5px] text-[#EAE2D6]/85 ${openKey === 'collections' ? 'block' : 'hidden md:block'}`}>
              <li>
                <button type="button" onClick={() => onOpenCollection({ category: 'Rings', title: 'Rings' })} className="hover:text-[#F8F5EF]">
                  Rings
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenCollection({ category: 'Pendants', title: 'Pendants' })} className="hover:text-[#F8F5EF]">
                  Pendants
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenCollection({ category: 'Earrings', title: 'Earrings' })} className="hover:text-[#F8F5EF]">
                  Earrings
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenCollection({ category: 'Bracelets', title: 'Bracelets' })} className="hover:text-[#F8F5EF]">
                  Bracelets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCollection({ availability: 'Ready to Ship', title: 'Ready-to-Ship Selection' })}
                  className="hover:text-[#F8F5EF]"
                >
                  Ready to Ship
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Service & Information */}
          <div className="min-w-0 border-t border-[#F8F5EF]/15 pt-4 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggle('service')}
              aria-expanded={openKey === 'service'}
              className="w-full flex items-center justify-between md:cursor-default text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#C6A46A]"
            >
              <span>Service &amp; Information</span>
              <ChevronDown
                className={`w-4 h-4 md:hidden transition-transform duration-200 ${openKey === 'service' ? 'rotate-180' : ''}`}
              />
            </button>
            <ul className={`mt-3 space-y-2.5 text-[13.5px] text-[#EAE2D6]/85 ${openKey === 'service' ? 'block' : 'hidden md:block'}`}>
              <li>
                <button type="button" onClick={() => onOpenSection('bespoke-atelier')} className="hover:text-[#F8F5EF]">
                  Bespoke Atelier
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenSection('our-story')} className="hover:text-[#F8F5EF]">
                  Our Story
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenSection('journal')} className="hover:text-[#F8F5EF]">
                  Atelier Journal
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenWishlist} className="hover:text-[#F8F5EF]">
                  Saved Wishlist
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Visit / Contact Us */}
          <div className="min-w-0 border-t border-[#F8F5EF]/15 pt-4 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggle('visit')}
              aria-expanded={openKey === 'visit'}
              className="w-full flex items-center justify-between md:cursor-default text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#C6A46A]"
            >
              <span>Contact Us</span>
              <ChevronDown
                className={`w-4 h-4 md:hidden transition-transform duration-200 ${openKey === 'visit' ? 'rotate-180' : ''}`}
              />
            </button>
            <div className={`mt-3 space-y-2.5 text-[13.5px] text-[#EAE2D6]/85 ${openKey === 'visit' ? 'block' : 'hidden md:block'}`}>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C6A46A] shrink-0 mt-1" strokeWidth={1.6} />
                <span className="leading-snug">{BRAND_ADDRESS}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" strokeWidth={1.6} />
                <a href={BRAND_PHONE_TEL} className="hover:text-[#F8F5EF] tabular-nums whitespace-nowrap">
                  {BRAND_PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" strokeWidth={1.6} />
                <a href={BRAND_EMAIL_MAILTO} className="hover:text-[#F8F5EF] truncate">
                  {BRAND_EMAIL}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" strokeWidth={1.6} />
                <a
                  href={BRAND_INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F8F5EF] underline underline-offset-4 decoration-[#C6A46A]"
                >
                  @getacarat
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Facebook className="w-3.5 h-3.5 text-[#C6A46A] shrink-0" strokeWidth={1.6} />
                <a
                  href={BRAND_FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F8F5EF] underline underline-offset-4 decoration-[#C6A46A]"
                >
                  facebook.com/getacarat
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Neutral informational certification & payment notes */}
        <div className="py-6 border-b border-[#F8F5EF]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#EAE2D6]/75">
          <div>
            <p>
              Grading documentation details (where applicable) are confirmed per individual stone upon enquiry.
            </p>
            <p className="mt-1">
              Payment methods are confirmed directly upon order review; online checkout operates in preview mode.
            </p>
          </div>
          <p className="whitespace-nowrap shrink-0 text-[#EAE2D6]/70">© {new Date().getFullYear()} {BRAND_NAME}</p>
        </div>

        {/* Bottom Legal Links */}
        <div className="pt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#EAE2D6]/80">
          <button type="button" onClick={() => onOpenPolicy('privacy')} className="hover:text-[#C6A46A]">
            Privacy Policy
          </button>
          <button type="button" onClick={() => onOpenPolicy('terms')} className="hover:text-[#C6A46A]">
            Terms &amp; Conditions
          </button>
          <button type="button" onClick={() => onOpenPolicy('shipping')} className="hover:text-[#C6A46A]">
            Shipping Policy
          </button>
          <button type="button" onClick={() => onOpenPolicy('returns')} className="hover:text-[#C6A46A]">
            Returns Policy
          </button>
        </div>
      </div>
    </footer>
  );
}
