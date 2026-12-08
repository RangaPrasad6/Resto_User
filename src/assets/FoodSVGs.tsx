import React from 'react';

interface FoodSVGProps {
  name: string;
  className?: string;
}

export const FoodSVG: React.FC<FoodSVGProps> = ({ name, className = 'w-full h-full drop-shadow-md' }) => {
  switch (name) {
    case 'rider':
      return (
        <svg viewBox="0 0 200 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="scooterGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="bodyGreen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <radialGradient id="wheelGrad" cx="50%" cy="50%" r="50%">
              <stop offset="40%" stopColor="#1F2937" />
              <stop offset="70%" stopColor="#374151" />
              <stop offset="100%" stopColor="#111827" />
            </radialGradient>
          </defs>
          <ellipse cx="95" cy="148" rx="80" ry="8" fill="rgba(0,0,0,0.18)" filter="blur(3px)" />
          <path d="M5 110 H40" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          <path d="M15 125 H55" stroke="#86EFAC" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M2 138 H45" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <circle cx="56" cy="126" r="24" fill="url(#wheelGrad)" />
          <circle cx="56" cy="126" r="13" fill="#9CA3AF" />
          <circle cx="56" cy="126" r="6" fill="#E5E7EB" />
          <circle cx="154" cy="126" r="24" fill="url(#wheelGrad)" />
          <circle cx="154" cy="126" r="13" fill="#9CA3AF" />
          <circle cx="154" cy="126" r="6" fill="#E5E7EB" />
          <path d="M52 118 Q75 124 105 124 L142 120 L136 102 L90 102 Z" fill="#E5E7EB" />
          <path d="M54 116 L48 95 L95 95 L92 112 Z" fill="url(#scooterGreen)" />
          <rect x="36" y="55" width="40" height="42" rx="7" fill="#047857" stroke="#34D399" strokeWidth="2" />
          <path d="M40 76 H72" stroke="#A7F3D0" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="56" cy="66" r="5" fill="#FBBF24" />
          <path d="M124 115 L145 68 L138 66 L120 112 Z" fill="#D1D5DB" />
          <path d="M135 68 Q150 78 152 105 L136 106 Z" fill="url(#scooterGreen)" />
          <path d="M152 78 L195 65 L195 105 L150 86 Z" fill="url(#scooterGreen)" opacity="0.15" />
          <circle cx="150" cy="80" r="6" fill="#FEF08A" />
          <path d="M138 66 L128 58 M140 68 L148 60" stroke="#374151" strokeWidth="5" strokeLinecap="round" />
          <path d="M85 86 L108 92 L112 118" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 62 C80 62 86 52 102 55 C114 57 116 75 110 88 L85 84 Z" fill="url(#bodyGreen)" />
          <path d="M88 64 L102 78" stroke="#A7F3D0" strokeWidth="2" />
          <path d="M96 60 L122 66 L134 62" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="134" cy="62" r="5" fill="#FCD34D" />
          <ellipse cx="106" cy="38" rx="14" ry="15" fill="#047857" />
          <path d="M100 36 Q116 34 118 44 L104 45 Z" fill="#111827" />
          <circle cx="98" cy="34" r="3" fill="#34D399" />
        </svg>
      );

    case 'burger':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="bunTop" cx="45%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <linearGradient id="patty" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5B21B6" />
              <stop offset="0%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
            <linearGradient id="cheese" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="88" rx="36" ry="6" fill="rgba(0,0,0,0.14)" filter="blur(2px)" />
          <path d="M18 72 C18 67 22 65 50 65 C78 65 82 67 82 72 C82 78 76 84 50 84 C24 84 18 78 18 72 Z" fill="#D97706" />
          <rect x="14" y="58" width="72" height="12" rx="6" fill="url(#patty)" />
          <path d="M20 58 L80 58 L72 68 L60 62 L48 70 L34 60 L20 66 Z" fill="url(#cheese)" />
          <rect x="18" y="50" width="30" height="7" rx="3.5" fill="#EF4444" />
          <rect x="46" y="50" width="36" height="7" rx="3.5" fill="#DC2626" />
          <path d="M13 47 Q22 42 30 48 Q40 43 50 48 Q60 42 70 48 Q78 43 87 47 L85 53 Q74 50 64 54 Q50 49 38 54 Q25 49 15 53 Z" fill="#22C55E" />
          <path d="M15 45 C15 22 28 14 50 14 C72 14 85 22 85 45 C85 48 80 50 50 50 C20 50 15 48 15 45 Z" fill="url(#bunTop)" />
          <ellipse cx="38" cy="24" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(-15 38 24)" />
          <ellipse cx="52" cy="20" rx="2" ry="1.2" fill="#FEF3C7" />
          <ellipse cx="64" cy="25" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(20 64 25)" />
          <ellipse cx="30" cy="34" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(-30 30 34)" />
          <ellipse cx="48" cy="32" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(10 48 32)" />
          <ellipse cx="68" cy="35" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(25 68 35)" />
          <ellipse cx="58" cy="40" rx="1.8" ry="1.2" fill="#FEF3C7" />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="cheeseGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="60%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="88" rx="32" ry="5" fill="rgba(0,0,0,0.12)" filter="blur(2px)" />
          <path d="M18 24 Q50 12 82 24 C86 28 84 34 78 35 Q50 20 22 35 C16 34 14 28 18 24 Z" fill="#B45309" />
          <path d="M19 25 Q50 14 81 25 L50 86 Z" fill="url(#cheeseGrad)" />
          <path d="M17 23 Q50 10 83 23 C86 26 83 31 80 32 Q50 17 20 32 C17 31 14 26 17 23 Z" fill="#D97706" />
          <circle cx="50" cy="38" r="8" fill="#B91C1C" />
          <circle cx="49" cy="37" r="7" fill="#DC2626" />
          <circle cx="48" cy="36" r="2" fill="#FCA5A5" opacity="0.6" />
          <circle cx="37" cy="54" r="7.5" fill="#B91C1C" />
          <circle cx="36" cy="53" r="6.5" fill="#DC2626" />
          <circle cx="35" cy="52" r="1.8" fill="#FCA5A5" opacity="0.6" />
          <circle cx="60" cy="57" r="7" fill="#B91C1C" />
          <circle cx="59" cy="56" r="6" fill="#DC2626" />
          <circle cx="58" cy="55" r="1.6" fill="#FCA5A5" opacity="0.6" />
          <circle cx="48" cy="72" r="5" fill="#B91C1C" />
          <circle cx="47" cy="71" r="4.2" fill="#DC2626" />
          <path d="M42 45 C40 40 45 36 49 41 C47 46 43 47 42 45 Z" fill="#15803D" />
          <path d="M57 48 C55 44 60 41 63 45 C62 49 58 50 57 48 Z" fill="#16A34A" />
          <circle cx="38" cy="38" r="2" fill="#FEF08A" />
          <circle cx="58" cy="68" r="1.8" fill="#FEF08A" />
        </svg>
      );

    case 'sushi':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="riceGrad" cx="50%" cy="50%" r="50%">
              <stop offset="60%" stopColor="#FFFFFF" />
              <stop offset="90%" stopColor="#F3F4F6" />
              <stop offset="100%" stopColor="#E5E7EB" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="85" rx="35" ry="6" fill="rgba(0,0,0,0.12)" filter="blur(2px)" />
          <path d="M12 28 L88 46" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 36 L88 51" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="44" cy="62" rx="28" ry="20" fill="#111827" />
          <path d="M16 62 C16 74 28 82 44 82 C60 82 72 74 72 62 L72 56 C72 68 60 76 44 76 C28 76 16 68 16 56 Z" fill="#030712" />
          <ellipse cx="44" cy="60" rx="24" ry="16" fill="url(#riceGrad)" />
          <rect x="36" y="52" width="16" height="15" rx="3" fill="#FB923C" />
          <path d="M38 54 L50 64 M40 52 L51 61" stroke="#FDBA74" strokeWidth="1.5" />
          <path d="M30 55 C30 50 36 50 38 56 C37 62 31 62 30 55 Z" fill="#84CC16" />
          <path d="M32 55 C32 52 35 52 36 56 C35 59 32 59 32 55 Z" fill="#A3E635" />
          <rect x="42" y="66" width="9" height="5" rx="2" fill="#22C55E" />
          <circle cx="48" cy="50" r="1.5" fill="#EA580C" />
          <circle cx="52" cy="51" r="1.5" fill="#EA580C" />
          <circle cx="50" cy="48" r="1.3" fill="#EA580C" />
          <ellipse cx="74" cy="66" rx="14" ry="18" fill="#4D7C0F" transform="rotate(15 74 66)" />
          <ellipse cx="74" cy="66" rx="11" ry="15" fill="#BEF264" transform="rotate(15 74 66)" />
          <ellipse cx="73" cy="68" rx="6" ry="7" fill="#78350F" transform="rotate(15 73 68)" />
        </svg>
      );

    case 'bento':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="86" rx="34" ry="6" fill="rgba(0,0,0,0.14)" filter="blur(2px)" />
          <rect x="18" y="28" width="64" height="52" rx="12" fill="#2563EB" />
          <rect x="20" y="30" width="60" height="48" rx="10" fill="#1D4ED8" />
          <rect x="24" y="34" width="24" height="40" rx="6" fill="#F8FAFC" />
          <circle cx="36" cy="54" r="5" fill="#DC2626" />
          <circle cx="36" cy="53" r="1.5" fill="#FCA5A5" />
          <circle cx="31" cy="42" r="1" fill="#1E293B" />
          <circle cx="41" cy="44" r="1" fill="#1E293B" />
          <circle cx="33" cy="66" r="1" fill="#1E293B" />
          <circle cx="39" cy="64" r="1" fill="#1E293B" />
          <rect x="52" y="34" width="24" height="18" rx="6" fill="#0F172A" />
          <rect x="55" y="38" width="18" height="10" rx="4" fill="#FB923C" />
          <path d="M57 39 L71 47 M60 38 L72 45" stroke="#FED7AA" strokeWidth="1.2" />
          <rect x="62" y="38" width="4" height="10" rx="1" fill="#1E293B" />
          <rect x="52" y="56" width="24" height="18" rx="6" fill="#0F172A" />
          <rect x="55" y="60" width="10" height="11" rx="2" fill="#FDE047" />
          <rect x="58" y="60" width="3" height="11" rx="0.5" fill="#1E293B" />
          <circle cx="70" cy="63" r="3" fill="#84CC16" />
          <circle cx="68" cy="68" r="3" fill="#65A30D" />
          <path d="M12 24 L68 18" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M14 27 L70 21" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'chicken':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="crunchGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="40%" stopColor="#D97706" />
              <stop offset="85%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="86" rx="34" ry="6" fill="rgba(0,0,0,0.12)" filter="blur(2px)" />
          <g transform="rotate(35 50 50)">
            <path d="M68 47 L82 47" stroke="#F1F5F9" strokeWidth="8" strokeLinecap="round" />
            <circle cx="83" cy="43" r="5" fill="#E2E8F0" />
            <circle cx="83" cy="51" r="5" fill="#CBD5E1" />
            <path d="M22 50 C22 30 40 24 60 36 C70 42 70 58 60 64 C40 76 22 70 22 50 Z" fill="url(#crunchGrad)" />
            <circle cx="34" cy="42" r="3" fill="#FDE68A" opacity="0.8" />
            <circle cx="44" cy="35" r="2.5" fill="#FDE68A" opacity="0.8" />
            <circle cx="48" cy="48" r="3.2" fill="#FDE68A" opacity="0.7" />
            <circle cx="38" cy="56" r="3" fill="#FDE68A" opacity="0.8" />
            <circle cx="56" cy="44" r="2" fill="#FDE68A" opacity="0.7" />
            <circle cx="28" cy="52" r="2.5" fill="#FDE68A" opacity="0.7" />
            <circle cx="54" cy="56" r="2.2" fill="#78350F" opacity="0.5" />
            <circle cx="42" cy="62" r="2" fill="#78350F" opacity="0.5" />
            <circle cx="32" cy="36" r="1.8" fill="#78350F" opacity="0.4" />
          </g>
        </svg>
      );

    case 'tempura':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="tempuraGrad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="86" rx="35" ry="5" fill="rgba(0,0,0,0.12)" filter="blur(2px)" />
          <path d="M22 68 C16 66 14 58 18 52 C20 48 24 50 26 56 Z" fill="#EF4444" />
          <path d="M18 72 C12 70 12 62 16 58 C18 56 22 58 24 64 Z" fill="#F87171" />
          <path d="M20 76 C16 76 14 70 18 66 Z" fill="#DC2626" />
          <path d="M24 64 Q32 40 50 36 Q72 32 82 52 Q86 64 78 72 Q68 80 50 74 Q34 70 24 64 Z" fill="url(#tempuraGrad)" />
          <circle cx="42" cy="44" r="3.5" fill="#FEF9C3" />
          <circle cx="56" cy="40" r="3" fill="#FEF9C3" />
          <circle cx="68" cy="48" r="4" fill="#FEF9C3" />
          <circle cx="74" cy="58" r="3" fill="#FEF9C3" />
          <circle cx="60" cy="62" r="3.5" fill="#FEF9C3" />
          <circle cx="46" cy="58" r="3" fill="#FEF9C3" />
          <circle cx="36" cy="52" r="2.5" fill="#FEF9C3" />
          <path d="M48 34 L52 28 L55 35" fill="#FBBF24" />
          <path d="M64 36 L68 30 L71 38" fill="#FBBF24" />
          <path d="M78 46 L85 43 L81 51" fill="#FBBF24" />
        </svg>
      );

    case 'ramen':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="brothGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="60%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="88" rx="32" ry="5" fill="rgba(0,0,0,0.14)" filter="blur(2px)" />
          <path d="M42 22 Q46 14 43 6" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M50 20 Q54 12 51 4" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <path d="M58 22 Q62 14 59 6" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M18 42 C18 68 32 82 50 82 C68 82 82 68 82 42 Z" fill="#2563EB" />
          <path d="M22 42 C22 65 34 78 50 78 C66 78 78 65 78 42 Z" fill="#1D4ED8" />
          <ellipse cx="50" cy="42" rx="32" ry="12" fill="#3B82F6" />
          <ellipse cx="50" cy="42" rx="29" ry="10" fill="url(#brothGrad)" />
          <path d="M30 40 Q38 46 44 41 Q50 36 56 42 Q62 46 68 40" stroke="#FBBF24" strokeWidth="3" fill="none" />
          <path d="M34 44 Q42 50 48 45 Q54 40 60 46" stroke="#FDE047" strokeWidth="2.5" fill="none" />
          <ellipse cx="38" cy="42" rx="7" ry="5" fill="#FFFFFF" />
          <ellipse cx="38" cy="42" rx="4.5" ry="3.2" fill="#F97316" />
          <circle cx="37" cy="41" r="1.2" fill="#FED7AA" />
          <rect x="62" y="26" width="14" height="18" rx="2" fill="#0F172A" transform="rotate(15 62 26)" />
          <circle cx="56" cy="42" r="6" fill="#B91C1C" />
          <path d="M52 42 Q56 44 60 42" stroke="#FCA5A5" strokeWidth="1.5" fill="none" />
          <circle cx="48" cy="38" r="1.5" fill="#22C55E" />
          <circle cx="44" cy="48" r="1.5" fill="#16A34A" />
          <circle cx="52" cy="48" r="1.5" fill="#22C55E" />
        </svg>
      );

    case 'cola':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="88" rx="16" ry="4" fill="rgba(0,0,0,0.15)" filter="blur(2px)" />
          <rect x="44" y="10" width="12" height="6" rx="2" fill="#DC2626" />
          <path d="M46 16 L46 28 L38 42 L38 78 C38 84 42 86 50 86 C58 86 62 84 62 78 L62 42 L54 28 L54 16 Z" fill="#1C1917" />
          <rect x="38" y="52" width="24" height="18" fill="#DC2626" />
          <path d="M40 61 Q46 58 52 62 Q58 66 62 61" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <path d="M41 44 L41 76" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.3" />
          <path d="M59 44 L59 76" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.15" />
        </svg>
      );

    case 'latte':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="35%" stopColor="#D97706" />
              <stop offset="70%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="88" rx="20" ry="4" fill="rgba(0,0,0,0.14)" filter="blur(2px)" />
          <path d="M58 8 L54 40" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 36 C32 24 42 20 50 20 C58 20 68 24 68 36 Z" fill="#FFFBEB" />
          <path d="M36 32 Q44 26 50 26 Q56 26 64 32" stroke="#B45309" strokeWidth="2" fill="none" />
          <path d="M40 28 Q48 24 54 28" stroke="#D97706" strokeWidth="1.5" fill="none" />
          <path d="M30 36 L36 84 C37 86 42 86 50 86 C58 86 63 86 64 84 L70 36 Z" fill="url(#coffeeGrad)" />
          <rect x="42" y="44" width="10" height="9" rx="2" fill="#FFFFFF" opacity="0.35" transform="rotate(10 42 44)" />
          <rect x="52" y="52" width="9" height="9" rx="2" fill="#FFFFFF" opacity="0.3" transform="rotate(-15 52 52)" />
          <path d="M34 40 L38 80" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        </svg>
      );

    case 'shake':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="88" rx="18" ry="4" fill="rgba(0,0,0,0.14)" filter="blur(2px)" />
          <path d="M58 8 L53 38" stroke="#F43F5E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M57 12 L55 16 M55 20 L53 24 M53 28 L51 32" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="62" cy="22" r="6" fill="#E11D48" />
          <path d="M58 18 L64 16 L61 22" fill="#16A34A" />
          <circle cx="61" cy="23" r="0.8" fill="#FEF08A" />
          <circle cx="64" cy="21" r="0.8" fill="#FEF08A" />
          <path d="M34 36 C34 26 42 22 50 22 C58 22 66 26 66 36 Z" fill="#FFF1F2" />
          <path d="M32 36 L38 84 C38 86 42 86 50 86 C58 86 62 86 62 84 L68 36 Z" fill="#FB7185" />
          <path d="M36 42 Q42 50 38 60 Q34 70 40 76" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M35 40 L39 80" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" fill="#22C55E" />
          <text x="50" y="55" fontSize="30" textAnchor="middle" fill="white">🥗</text>
        </svg>
      );
  }
};
