import type { DiamondShape, SettingStyle } from '../types';

export function SettingLineIcon({ setting, className = 'w-8 h-8' }: { setting: SettingStyle; className?: string }) {
  const stroke = 'currentColor';
  switch (setting) {
    case 'Solitaire':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="29" r="11" stroke={stroke} strokeWidth="1.4" />
          <circle cx="24" cy="29" r="8.2" stroke={stroke} strokeWidth="0.9" opacity="0.55" />
          <path d="M24 9 L30 14.5 L24 19 L18 14.5 Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M21 14.5 H27 M24 9 V19" stroke={stroke} strokeWidth="0.9" opacity="0.6" />
        </svg>
      );
    case 'Halo':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="10.5" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="24" cy="14" rx="8.5" ry="6.2" stroke={stroke} strokeWidth="1.2" strokeDasharray="1.8 1.8" />
          <ellipse cx="24" cy="14" rx="4.5" ry="3.3" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'Side Stone':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="29" r="11" stroke={stroke} strokeWidth="1.4" />
          <path d="M24 9 L29 14 L24 18.5 L19 14 Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="15" cy="21.5" r="2" stroke={stroke} strokeWidth="1.1" />
          <circle cx="33" cy="21.5" r="2" stroke={stroke} strokeWidth="1.1" />
          <circle cx="12.8" cy="25.5" r="1.4" stroke={stroke} strokeWidth="1" />
          <circle cx="35.2" cy="25.5" r="1.4" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case 'Trilogy':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="10.5" stroke={stroke} strokeWidth="1.4" />
          <path d="M24 9.5 L28.8 14.3 L24 19 L19.2 14.3 Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M14.5 13 L17.8 16.3 L14.5 19.6 L11.2 16.3 Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M33.5 13 L36.8 16.3 L33.5 19.6 L30.2 16.3 Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'Under Halo':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 31 C12 22 36 22 36 31 C36 36 31 39 24 39 C17 39 12 36 12 31 Z" stroke={stroke} strokeWidth="1.4" />
          <path d="M16 14 L20 10 H28 L32 14 L24 23 Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18.5 19.5 H29.5" stroke={stroke} strokeWidth="1.3" strokeDasharray="1.5 1.8" />
          <line x1="20" y1="10" x2="28" y2="14" stroke={stroke} strokeWidth="0.8" opacity="0.55" />
          <line x1="28" y1="10" x2="20" y2="14" stroke={stroke} strokeWidth="0.8" opacity="0.55" />
        </svg>
      );
    case 'Toi-et-Moi':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30.5" r="10" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="19.5" cy="15.5" rx="4.2" ry="6" transform="rotate(-18 19.5 15.5)" stroke={stroke} strokeWidth="1.4" />
          <rect x="25" y="10.5" width="7.2" height="9.4" rx="1.2" transform="rotate(14 28.6 15.2)" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'Gemstone':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="10.5" stroke={stroke} strokeWidth="1.4" />
          <rect x="18.2" y="8.5" width="11.6" height="12" rx="2.2" fill="#C6A46A" fillOpacity="0.22" stroke={stroke} strokeWidth="1.4" />
          <rect x="20.6" y="11" width="6.8" height="7" rx="1" stroke={stroke} strokeWidth="0.9" opacity="0.7" />
        </svg>
      );
  }
}

export function DiamondShapeIcon({ shape, className = 'w-7 h-7' }: { shape: DiamondShape; className?: string }) {
  const stroke = 'currentColor';
  switch (shape) {
    case 'Round':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="13" stroke={stroke} strokeWidth="1.3" />
          <polygon points="20,10 27,13 30,20 27,27 20,30 13,27 10,20 13,13" stroke={stroke} strokeWidth="0.85" opacity="0.6" />
          <line x1="20" y1="7" x2="20" y2="33" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
          <line x1="7" y1="20" x2="33" y2="20" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
        </svg>
      );
    case 'Oval':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <ellipse cx="20" cy="20" rx="10" ry="14" stroke={stroke} strokeWidth="1.3" />
          <ellipse cx="20" cy="20" rx="5.5" ry="9" stroke={stroke} strokeWidth="0.85" opacity="0.6" />
          <line x1="20" y1="6" x2="20" y2="34" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
          <line x1="10" y1="20" x2="30" y2="20" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
        </svg>
      );
    case 'Emerald':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="14,7 26,7 30,11 30,29 26,33 14,33 10,29 10,11" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="15.5,10.5 24.5,10.5 26.8,12.8 26.8,27.2 24.5,29.5 15.5,29.5 13.2,27.2 13.2,12.8" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
          <rect x="16.2" y="13.5" width="7.6" height="13" stroke={stroke} strokeWidth="0.7" opacity="0.45" />
        </svg>
      );
    case 'Pear':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 6 C25 14 31 19 31 25 C31 30.8 26.2 34.5 20 34.5 C13.8 34.5 9 30.8 9 25 C9 19 15 14 20 6 Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M20 11 C23.3 16.5 27 20 27 24.5 C27 28.4 23.9 31 20 31 C16.1 31 13 28.4 13 24.5 C13 20 16.7 16.5 20 11 Z" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
        </svg>
      );
    case 'Radiant':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="14,7.5 26,7.5 30,11.5 30,28.5 26,32.5 14,32.5 10,28.5 10,11.5" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="14" y1="7.5" x2="26" y2="32.5" stroke={stroke} strokeWidth="0.75" opacity="0.5" />
          <line x1="26" y1="7.5" x2="14" y2="32.5" stroke={stroke} strokeWidth="0.75" opacity="0.5" />
          <line x1="10" y1="11.5" x2="30" y2="28.5" stroke={stroke} strokeWidth="0.7" opacity="0.4" />
          <line x1="30" y1="11.5" x2="10" y2="28.5" stroke={stroke} strokeWidth="0.7" opacity="0.4" />
        </svg>
      );
    case 'Princess':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="8.5" y="8.5" width="23" height="23" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="8.5" y1="8.5" x2="31.5" y2="31.5" stroke={stroke} strokeWidth="0.8" opacity="0.55" />
          <line x1="31.5" y1="8.5" x2="8.5" y2="31.5" stroke={stroke} strokeWidth="0.8" opacity="0.55" />
          <polygon points="20,12 28,20 20,28 12,20" stroke={stroke} strokeWidth="0.75" opacity="0.55" />
        </svg>
      );
    case 'Marquise':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 5.5 C29 13 29 27 20 34.5 C11 27 11 13 20 5.5 Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M20 11 C25 16 25 24 20 29 C15 24 15 16 20 11 Z" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
          <line x1="20" y1="5.5" x2="20" y2="34.5" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
        </svg>
      );
    case 'Heart':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 32.5 C11.5 26 7 20.5 7 15.2 C7 11 10.2 8 14 8 C16.6 8 18.8 9.4 20 11.4 C21.2 9.4 23.4 8 26 8 C29.8 8 33 11 33 15.2 C33 20.5 28.5 26 20 32.5 Z" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M20 28 C14 23 11 19 11 15.3 C11 13 12.6 11.5 14.8 11.5 C16.8 11.5 18.6 12.8 20 15 C21.4 12.8 23.2 11.5 25.2 11.5 C27.4 11.5 29 13 29 15.3 C29 19 26 23 20 28 Z" stroke={stroke} strokeWidth="0.75" opacity="0.5" />
        </svg>
      );
    case 'Cushion':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="8.5" y="8.5" width="23" height="23" rx="6.5" stroke={stroke} strokeWidth="1.3" />
          <polygon points="20,12 27.5,14 28,20 27.5,26 20,28 12.5,26 12,20 12.5,14" stroke={stroke} strokeWidth="0.8" opacity="0.55" />
          <line x1="20" y1="8.5" x2="20" y2="31.5" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
          <line x1="8.5" y1="20" x2="31.5" y2="20" stroke={stroke} strokeWidth="0.6" opacity="0.35" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.23 8.25zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" />
    </svg>
  );
}

export function FiveStarsArtwork({ className = 'h-3.5' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 text-[#C6A46A] ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg key={idx} viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M8 1.2l1.95 4.1 4.5.62-3.28 3.16.8 4.48L8 11.4l-3.97 2.16.8-4.48L1.55 5.92l4.5-.62L8 1.2z" />
        </svg>
      ))}
    </div>
  );
}

export function LocaleFlagIcon({ flag }: { flag: 'AE' | 'GB' | 'US' | 'EU' }) {
  switch (flag) {
    case 'AE':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DED4C5]" aria-hidden="true">
          <rect width="20" height="4.67" fill="#00732F" />
          <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#1F1F1F" />
          <rect width="5.5" height="14" fill="#FF0000" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DED4C5]" aria-hidden="true">
          <rect width="20" height="14" fill="#2A3A63" />
          <path d="M0 0 L20 14 M20 0 L0 14" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0 0 L20 14 M20 0 L0 14" stroke="#A63434" strokeWidth="1.2" />
          <path d="M10 0 V14 M0 7 H20" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M10 0 V14 M0 7 H20" stroke="#A63434" strokeWidth="2" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DED4C5]" aria-hidden="true">
          <rect width="20" height="14" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((y) => (
            <rect key={y} y={y} width="20" height="1" fill="#A63434" />
          ))}
          <rect width="9" height="7" fill="#2A3A63" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 20 14" className="w-4 h-3 rounded-[2px] shrink-0 border border-[#DED4C5]" aria-hidden="true">
          <rect width="20" height="14" fill="#2A3A63" />
          <circle cx="10" cy="7" r="4" fill="none" stroke="#C6A46A" strokeWidth="1.1" strokeDasharray="1.2 1.8" />
        </svg>
      );
  }
}

export function InstagramColorIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookColorIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path
        d="M15.4 12.6l.45-2.9h-2.8V7.82c0-.8.39-1.57 1.64-1.57H16V3.78s-1.15-.2-2.25-.2c-2.3 0-3.8 1.39-3.8 3.91V9.7H7.38v2.9h2.57v7.02c.52.08 1.04.12 1.58.12s1.07-.04 1.58-.12V12.6h2.29z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppColorIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#25D366" />
      <path
        d="M12.03 4.5a7.44 7.44 0 0 0-6.44 11.17l-.92 3.36 3.44-.9A7.44 7.44 0 1 0 12.03 4.5zm0 13.61a6.13 6.13 0 0 1-3.13-.86l-.22-.13-2.04.53.54-1.99-.14-.23a6.15 6.15 0 1 1 4.99 2.68zm3.37-4.6c-.18-.09-1.1-.54-1.27-.6s-.29-.09-.42.09-.48.6-.59.73-.22.14-.4.05a5.04 5.04 0 0 1-1.48-.91 5.56 5.56 0 0 1-1.02-1.27c-.11-.18-.01-.28.08-.37.08-.08.18-.22.28-.32s.12-.19.18-.31.03-.23-.01-.32-.42-1-.57-1.37c-.15-.36-.3-.31-.42-.32h-.35a.68.68 0 0 0-.49.23 2.06 2.06 0 0 0-.65 1.54c0 .91.66 1.79.75 1.91s1.3 1.99 3.16 2.79c.44.19.79.3 1.05.39.44.14.84.12 1.16.07.35-.05 1.1-.45 1.25-.88s.15-.8.11-.88-.17-.13-.35-.22z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function EmailColorIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#EA4335" />
      <rect x="4.5" y="6.8" width="15" height="10.4" rx="1.6" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M5.2 7.6L12 12.7l6.8-5.1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

