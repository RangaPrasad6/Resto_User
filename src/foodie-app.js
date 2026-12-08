/**
 * Foodie Mobile Delivery App
 * Pixel-perfect recreation of the iOS Food Delivery UI
 * Includes sound effects, state management, live order tracking, cart, favorites, and responsive frame toggles.
 */

// Sound Engine using Web Audio API
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTap() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch(e) {}
  }

  playAddToCart() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.14);
    } catch(e) {}
  }

  playCouponSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [587.33, 739.99, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.18);
      });
    } catch(e) {}
  }

  playOrderCelebration() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.15, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.28);
      });
    } catch(e) {}
  }
}

const sounds = new SoundEngine();

// High Quality Vector Food Visuals
const FoodSVGs = {
  // Delivery scooter rider
  rider: `
    <svg viewBox="0 0 200 160" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="scooterGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#34D399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
        <linearGradient id="bodyGreen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="100%" stop-color="#047857"/>
        </linearGradient>
        <radialGradient id="wheelGrad" cx="50%" cy="50%" r="50%">
          <stop offset="40%" stop-color="#1F2937"/>
          <stop offset="70%" stop-color="#374151"/>
          <stop offset="100%" stop-color="#111827"/>
        </radialGradient>
      </defs>
      <!-- Ground speed shadow -->
      <ellipse cx="95" cy="148" rx="80" ry="8" fill="rgba(0,0,0,0.18)" filter="blur(3px)" />
      <!-- Speed lines -->
      <path d="M5 110 H40" stroke="#86EFAC" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
      <path d="M15 125 H55" stroke="#86EFAC" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      <path d="M2 138 H45" stroke="#86EFAC" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <!-- Back Wheel -->
      <circle cx="56" cy="126" r="24" fill="url(#wheelGrad)"/>
      <circle cx="56" cy="126" r="13" fill="#9CA3AF"/>
      <circle cx="56" cy="126" r="6" fill="#E5E7EB"/>
      <!-- Front Wheel -->
      <circle cx="154" cy="126" r="24" fill="url(#wheelGrad)"/>
      <circle cx="154" cy="126" r="13" fill="#9CA3AF"/>
      <circle cx="154" cy="126" r="6" fill="#E5E7EB"/>
      <!-- Scooter Base Chassis -->
      <path d="M52 118 Q75 124 105 124 L142 120 L136 102 L90 102 Z" fill="#E5E7EB"/>
      <path d="M54 116 L48 95 L95 95 L92 112 Z" fill="url(#scooterGreen)"/>
      <!-- Delivery Bag (Box on rear) -->
      <rect x="36" y="55" width="40" height="42" rx="7" fill="#047857" stroke="#34D399" stroke-width="2"/>
      <path d="M40 76 H72" stroke="#A7F3D0" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="56" cy="66" r="5" fill="#FBBF24"/>
      <!-- Front Steering & Shield -->
      <path d="M124 115 L145 68 L138 66 L120 112 Z" fill="#D1D5DB"/>
      <path d="M135 68 Q150 78 152 105 L136 106 Z" fill="url(#scooterGreen)"/>
      <!-- Headlight beam -->
      <path d="M152 78 L195 65 L195 105 L150 86 Z" fill="url(#scooterGreen)" opacity="0.15"/>
      <circle cx="150" cy="80" r="6" fill="#FEF08A"/>
      <!-- Handlebars -->
      <path d="M138 66 L128 58 M140 68 L148 60" stroke="#374151" stroke-width="5" stroke-linecap="round"/>
      <!-- Rider Body -->
      <!-- Legs -->
      <path d="M85 86 L108 92 L112 118" stroke="#1E293B" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Torso / Jacket -->
      <path d="M80 62 C80 62 86 52 102 55 C114 57 116 75 110 88 L85 84 Z" fill="url(#bodyGreen)"/>
      <path d="M88 64 L102 78" stroke="#A7F3D0" stroke-width="2"/>
      <!-- Arms & Hands -->
      <path d="M96 60 L122 66 L134 62" stroke="#059669" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="134" cy="62" r="5" fill="#FCD34D"/>
      <!-- Helmet -->
      <ellipse cx="106" cy="38" rx="14" ry="15" fill="#047857"/>
      <path d="M100 36 Q116 34 118 44 L104 45 Z" fill="#111827"/>
      <circle cx="98" cy="34" r="3" fill="#34D399"/>
    </svg>
  `,

  // 3D Juicy Burger
  burger: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bunTop" cx="45%" cy="30%" r="55%">
          <stop offset="0%" stop-color="#FCD34D"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </radialGradient>
        <linearGradient id="patty" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5B21B6"/>
          <stop offset="0%" stop-color="#78350F"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
        <linearGradient id="cheese" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="36" ry="6" fill="rgba(0,0,0,0.14)" filter="blur(2px)"/>
      <!-- Bottom Bun -->
      <path d="M18 72 C18 67 22 65 50 65 C78 65 82 67 82 72 C82 78 76 84 50 84 C24 84 18 78 18 72 Z" fill="#D97706"/>
      <!-- Beef Patty -->
      <rect x="14" y="58" width="72" height="12" rx="6" fill="url(#patty)"/>
      <!-- Melting Cheese Triangle / Drip -->
      <path d="M20 58 L80 58 L72 68 L60 62 L48 70 L34 60 L20 66 Z" fill="url(#cheese)"/>
      <!-- Tomato Slices -->
      <rect x="18" y="50" width="30" height="7" rx="3.5" fill="#EF4444"/>
      <rect x="46" y="50" width="36" height="7" rx="3.5" fill="#DC2626"/>
      <!-- Wavy Crispy Lettuce -->
      <path d="M13 47 Q22 42 30 48 Q40 43 50 48 Q60 42 70 48 Q78 43 87 47 L85 53 Q74 50 64 54 Q50 49 38 54 Q25 49 15 53 Z" fill="#22C55E"/>
      <!-- Top Bun Dome -->
      <path d="M15 45 C15 22 28 14 50 14 C72 14 85 22 85 45 C85 48 80 50 50 50 C20 50 15 48 15 45 Z" fill="url(#bunTop)"/>
      <!-- Sesame seeds on bun -->
      <ellipse cx="38" cy="24" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(-15 38 24)"/>
      <ellipse cx="52" cy="20" rx="2" ry="1.2" fill="#FEF3C7"/>
      <ellipse cx="64" cy="25" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(20 64 25)"/>
      <ellipse cx="30" cy="34" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(-30 30 34)"/>
      <ellipse cx="48" cy="32" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(10 48 32)"/>
      <ellipse cx="68" cy="35" rx="2" ry="1.2" fill="#FEF3C7" transform="rotate(25 68 35)"/>
      <ellipse cx="58" cy="40" rx="1.8" ry="1.2" fill="#FEF3C7"/>
    </svg>
  `,

  // 3D Pepperoni Pizza Slice
  pizza: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cheeseGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="60%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="32" ry="5" fill="rgba(0,0,0,0.12)" filter="blur(2px)"/>
      <!-- Crust Backing -->
      <path d="M18 24 Q50 12 82 24 C86 28 84 34 78 35 Q50 20 22 35 C16 34 14 28 18 24 Z" fill="#B45309"/>
      <path d="M19 25 Q50 14 81 25 L50 86 Z" fill="url(#cheeseGrad)"/>
      <!-- Crust Border Rim -->
      <path d="M17 23 Q50 10 83 23 C86 26 83 31 80 32 Q50 17 20 32 C17 31 14 26 17 23 Z" fill="#D97706"/>
      <!-- Pepperoni Discs with 3D Depth -->
      <!-- Pepperoni 1 -->
      <circle cx="50" cy="38" r="8" fill="#B91C1C"/>
      <circle cx="49" cy="37" r="7" fill="#DC2626"/>
      <circle cx="48" cy="36" r="2" fill="#FCA5A5" opacity="0.6"/>
      <!-- Pepperoni 2 -->
      <circle cx="37" cy="54" r="7.5" fill="#B91C1C"/>
      <circle cx="36" cy="53" r="6.5" fill="#DC2626"/>
      <circle cx="35" cy="52" r="1.8" fill="#FCA5A5" opacity="0.6"/>
      <!-- Pepperoni 3 -->
      <circle cx="60" cy="57" r="7" fill="#B91C1C"/>
      <circle cx="59" cy="56" r="6" fill="#DC2626"/>
      <circle cx="58" cy="55" r="1.6" fill="#FCA5A5" opacity="0.6"/>
      <!-- Pepperoni 4 (near tip) -->
      <circle cx="48" cy="72" r="5" fill="#B91C1C"/>
      <circle cx="47" cy="71" r="4.2" fill="#DC2626"/>
      <!-- Basil Leaves -->
      <path d="M42 45 C40 40 45 36 49 41 C47 46 43 47 42 45 Z" fill="#15803D"/>
      <path d="M57 48 C55 44 60 41 63 45 C62 49 58 50 57 48 Z" fill="#16A34A"/>
      <!-- Melted cheese strings -->
      <circle cx="38" cy="38" r="2" fill="#FEF08A"/>
      <circle cx="58" cy="68" r="1.8" fill="#FEF08A"/>
    </svg>
  `,

  // 3D Salmon Avocado Maki & Chopsticks
  sushi: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="riceGrad" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stop-color="#FFFFFF"/>
          <stop offset="90%" stop-color="#F3F4F6"/>
          <stop offset="100%" stop-color="#E5E7EB"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="85" rx="35" ry="6" fill="rgba(0,0,0,0.12)" filter="blur(2px)"/>
      <!-- Chopsticks angled -->
      <path d="M12 28 L88 46" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
      <path d="M12 36 L88 51" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Sushi Roll Outer (Black Nori) -->
      <ellipse cx="44" cy="62" rx="28" ry="20" fill="#111827"/>
      <!-- Nori 3D side -->
      <path d="M16 62 C16 74 28 82 44 82 C60 82 72 74 72 62 L72 56 C72 68 60 76 44 76 C28 76 16 68 16 56 Z" fill="#030712"/>
      <!-- White Rice Inner -->
      <ellipse cx="44" cy="60" rx="24" ry="16" fill="url(#riceGrad)"/>
      <!-- Salmon Core Center -->
      <rect x="36" y="52" width="16" height="15" rx="3" fill="#FB923C"/>
      <path d="M38 54 L50 64 M40 52 L51 61" stroke="#FDBA74" stroke-width="1.5"/>
      <!-- Fresh Green Avocado Slice -->
      <path d="M30 55 C30 50 36 50 38 56 C37 62 31 62 30 55 Z" fill="#84CC16"/>
      <path d="M32 55 C32 52 35 52 36 56 C35 59 32 59 32 55 Z" fill="#A3E635"/>
      <!-- Cucumber stick -->
      <rect x="42" y="66" width="9" height="5" rx="2" fill="#22C55E"/>
      <!-- Tobiko Orange Roe Garnish -->
      <circle cx="48" cy="50" r="1.5" fill="#EA580C"/>
      <circle cx="52" cy="51" r="1.5" fill="#EA580C"/>
      <circle cx="50" cy="48" r="1.3" fill="#EA580C"/>
      <!-- Half Avocado on the side -->
      <ellipse cx="74" cy="66" rx="14" ry="18" fill="#4D7C0F" transform="rotate(15 74 66)"/>
      <ellipse cx="74" cy="66" rx="11" ry="15" fill="#BEF264" transform="rotate(15 74 66)"/>
      <ellipse cx="73" cy="68" rx="6" ry="7" fill="#78350F" transform="rotate(15 73 68)"/>
    </svg>
  `,

  // 3D Bento Box
  bento: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Shadow -->
      <ellipse cx="50" cy="86" rx="34" ry="6" fill="rgba(0,0,0,0.14)" filter="blur(2px)"/>
      <!-- Bento Box Outer Container (Blue/Navy lacquer) -->
      <rect x="18" y="28" width="64" height="52" rx="12" fill="#2563EB"/>
      <rect x="20" y="30" width="60" height="48" rx="10" fill="#1D4ED8"/>
      <!-- Inner Divided Sections -->
      <!-- Section 1: Steamed Rice Bowl -->
      <rect x="24" y="34" width="24" height="40" rx="6" fill="#F8FAFC"/>
      <!-- Plum/Umeboshi center -->
      <circle cx="36" cy="54" r="5" fill="#DC2626"/>
      <circle cx="36" cy="53" r="1.5" fill="#FCA5A5"/>
      <!-- Black sesame seeds -->
      <circle cx="31" cy="42" r="1" fill="#1E293B"/>
      <circle cx="41" cy="44" r="1" fill="#1E293B"/>
      <circle cx="33" cy="66" r="1" fill="#1E293B"/>
      <circle cx="39" cy="64" r="1" fill="#1E293B"/>
      <!-- Section 2: Salmon Nigiri -->
      <rect x="52" y="34" width="24" height="18" rx="6" fill="#0F172A"/>
      <!-- Nigiri rice + salmon -->
      <rect x="55" y="38" width="18" height="10" rx="4" fill="#FB923C"/>
      <path d="M57 39 L71 47 M60 38 L72 45" stroke="#FED7AA" stroke-width="1.2"/>
      <rect x="62" y="38" width="4" height="10" rx="1" fill="#1E293B"/>
      <!-- Section 3: Edamame & Tamagoyaki Egg -->
      <rect x="52" y="56" width="24" height="18" rx="6" fill="#0F172A"/>
      <!-- Tamago slice (yellow) -->
      <rect x="55" y="60" width="10" height="11" rx="2" fill="#FDE047"/>
      <rect x="58" y="60" width="3" height="11" rx="0.5" fill="#1E293B"/>
      <!-- Green Edamame -->
      <circle cx="70" cy="63" r="3" fill="#84CC16"/>
      <circle cx="68" cy="68" r="3" fill="#65A30D"/>
      <!-- Chopsticks rested on box -->
      <path d="M12 24 L68 18" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M14 27 L70 21" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  // 3D Crispy Fried Chicken Drumstick
  chicken: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="crunchGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="40%" stop-color="#D97706"/>
          <stop offset="85%" stop-color="#B45309"/>
          <stop offset="100%" stop-color="#78350F"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="86" rx="34" ry="6" fill="rgba(0,0,0,0.12)" filter="blur(2px)"/>
      <!-- Drumstick Bone -->
      <g transform="rotate(35 50 50)">
        <path d="M68 47 L82 47" stroke="#F1F5F9" stroke-width="8" stroke-linecap="round"/>
        <!-- Bone Knobs -->
        <circle cx="83" cy="43" r="5" fill="#E2E8F0"/>
        <circle cx="83" cy="51" r="5" fill="#CBD5E1"/>
        <!-- Main Meaty Crispy Body -->
        <path d="M22 50 C22 30 40 24 60 36 C70 42 70 58 60 64 C40 76 22 70 22 50 Z" fill="url(#crunchGrad)"/>
        <!-- Crispy Breading Texture Bumps -->
        <circle cx="34" cy="42" r="3" fill="#FDE68A" opacity="0.8"/>
        <circle cx="44" cy="35" r="2.5" fill="#FDE68A" opacity="0.8"/>
        <circle cx="48" cy="48" r="3.2" fill="#FDE68A" opacity="0.7"/>
        <circle cx="38" cy="56" r="3" fill="#FDE68A" opacity="0.8"/>
        <circle cx="56" cy="44" r="2" fill="#FDE68A" opacity="0.7"/>
        <circle cx="28" cy="52" r="2.5" fill="#FDE68A" opacity="0.7"/>
        <circle cx="54" cy="56" r="2.2" fill="#78350F" opacity="0.5"/>
        <circle cx="42" cy="62" r="2" fill="#78350F" opacity="0.5"/>
        <circle cx="32" cy="36" r="1.8" fill="#78350F" opacity="0.4"/>
      </g>
    </svg>
  `,

  // 3D Crispy Prawn Tempura
  tempura: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="tempuraGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#D97706"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="86" rx="35" ry="5" fill="rgba(0,0,0,0.12)" filter="blur(2px)"/>
      <!-- Shrimp Tail (Pink / Orange segments) -->
      <path d="M22 68 C16 66 14 58 18 52 C20 48 24 50 26 56 Z" fill="#EF4444"/>
      <path d="M18 72 C12 70 12 62 16 58 C18 56 22 58 24 64 Z" fill="#F87171"/>
      <path d="M20 76 C16 76 14 70 18 66 Z" fill="#DC2626"/>
      <!-- Main Golden Tempura Batter -->
      <path d="M24 64 Q32 40 50 36 Q72 32 82 52 Q86 64 78 72 Q68 80 50 74 Q34 70 24 64 Z" fill="url(#tempuraGrad)"/>
      <!-- Crunchy batter flakes -->
      <circle cx="42" cy="44" r="3.5" fill="#FEF9C3"/>
      <circle cx="56" cy="40" r="3" fill="#FEF9C3"/>
      <circle cx="68" cy="48" r="4" fill="#FEF9C3"/>
      <circle cx="74" cy="58" r="3" fill="#FEF9C3"/>
      <circle cx="60" cy="62" r="3.5" fill="#FEF9C3"/>
      <circle cx="46" cy="58" r="3" fill="#FEF9C3"/>
      <circle cx="36" cy="52" r="2.5" fill="#FEF9C3"/>
      <!-- Crisp peaks -->
      <path d="M48 34 L52 28 L55 35" fill="#FBBF24"/>
      <path d="M64 36 L68 30 L71 38" fill="#FBBF24"/>
      <path d="M78 46 L85 43 L81 51" fill="#FBBF24"/>
    </svg>
  `,

  // 3D Tonkotsu Ramen Bowl
  ramen: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="brothGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="60%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#B45309"/>
        </radialGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="32" ry="5" fill="rgba(0,0,0,0.14)" filter="blur(2px)"/>
      <!-- Steam Wisps -->
      <path d="M42 22 Q46 14 43 6" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <path d="M50 20 Q54 12 51 4" stroke="#E2E8F0" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
      <path d="M58 22 Q62 14 59 6" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <!-- Blue Ceramic Bowl -->
      <path d="M18 42 C18 68 32 82 50 82 C68 82 82 68 82 42 Z" fill="#2563EB"/>
      <path d="M22 42 C22 65 34 78 50 78 C66 78 78 65 78 42 Z" fill="#1D4ED8"/>
      <!-- Rim -->
      <ellipse cx="50" cy="42" rx="32" ry="12" fill="#3B82F6"/>
      <!-- Rich Broth Surface -->
      <ellipse cx="50" cy="42" rx="29" ry="10" fill="url(#brothGrad)"/>
      <!-- Ramen Noodles (Golden curls) -->
      <path d="M30 40 Q38 46 44 41 Q50 36 56 42 Q62 46 68 40" stroke="#FBBF24" stroke-width="3" fill="none"/>
      <path d="M34 44 Q42 50 48 45 Q54 40 60 46" stroke="#FDE047" stroke-width="2.5" fill="none"/>
      <!-- Soft Boiled Egg (Ajitsuke Tamago) -->
      <ellipse cx="38" cy="42" rx="7" ry="5" fill="#FFFFFF"/>
      <ellipse cx="38" cy="42" rx="4.5" ry="3.2" fill="#F97316"/>
      <circle cx="37" cy="41" r="1.2" fill="#FED7AA"/>
      <!-- Nori Seaweed Sheet standing -->
      <rect x="62" y="26" width="14" height="18" rx="2" fill="#0F172A" transform="rotate(15 62 26)"/>
      <!-- Chashu Pork Slice -->
      <circle cx="56" cy="42" r="6" fill="#B91C1C"/>
      <path d="M52 42 Q56 44 60 42" stroke="#FCA5A5" stroke-width="1.5" fill="none"/>
      <!-- Chopped Scallions (green dots) -->
      <circle cx="48" cy="38" r="1.5" fill="#22C55E"/>
      <circle cx="44" cy="48" r="1.5" fill="#16A34A"/>
      <circle cx="52" cy="48" r="1.5" fill="#22C55E"/>
    </svg>
  `,

  // Classic Cola Bottle
  cola: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="16" ry="4" fill="rgba(0,0,0,0.15)" filter="blur(2px)"/>
      <!-- Bottle Cap -->
      <rect x="44" y="10" width="12" height="6" rx="2" fill="#DC2626"/>
      <!-- Bottle Neck -->
      <path d="M46 16 L46 28 L38 42 L38 78 C38 84 42 86 50 86 C58 86 62 84 62 78 L62 42 L54 28 L54 16 Z" fill="#1C1917"/>
      <!-- Red Label Banner -->
      <rect x="38" y="52" width="24" height="18" fill="#DC2626"/>
      <!-- White cursive wave on label -->
      <path d="M40 61 Q46 58 52 62 Q58 66 62 61" stroke="#FFFFFF" stroke-width="2" fill="none"/>
      <!-- Glass reflection highlights -->
      <path d="M41 44 L41 76" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.3"/>
      <path d="M59 44 L59 76" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" opacity="0.15"/>
    </svg>
  `,

  // Iced Caramel Latte
  latte: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FEF3C7"/>
          <stop offset="35%" stop-color="#D97706"/>
          <stop offset="70%" stop-color="#78350F"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="20" ry="4" fill="rgba(0,0,0,0.14)" filter="blur(2px)"/>
      <!-- Straw -->
      <path d="M58 8 L54 40" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>
      <!-- Whipped Cream Peak (Top Dome) -->
      <path d="M32 36 C32 24 42 20 50 20 C58 20 68 24 68 36 Z" fill="#FFFBEB"/>
      <path d="M36 32 Q44 26 50 26 Q56 26 64 32" stroke="#B45309" stroke-width="2" fill="none"/>
      <path d="M40 28 Q48 24 54 28" stroke="#D97706" stroke-width="1.5" fill="none"/>
      <!-- Clear Plastic Cup -->
      <path d="M30 36 L36 84 C37 86 42 86 50 86 C58 86 63 86 64 84 L70 36 Z" fill="url(#coffeeGrad)"/>
      <!-- Ice Cubes inside -->
      <rect x="42" y="44" width="10" height="9" rx="2" fill="#FFFFFF" opacity="0.35" transform="rotate(10 42 44)"/>
      <rect x="52" y="52" width="9" height="9" rx="2" fill="#FFFFFF" opacity="0.3" transform="rotate(-15 52 52)"/>
      <!-- Glass reflection -->
      <path d="M34 40 L38 80" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
    </svg>
  `,

  // Pink Strawberry Milkshake
  shake: `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Shadow -->
      <ellipse cx="50" cy="88" rx="18" ry="4" fill="rgba(0,0,0,0.14)" filter="blur(2px)"/>
      <!-- Striped Straw -->
      <path d="M58 8 L53 38" stroke="#F43F5E" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M57 12 L55 16 M55 20 L53 24 M53 28 L51 32" stroke="#FFFFFF" stroke-width="2"/>
      <!-- Fresh Strawberry Garnish -->
      <circle cx="62" cy="22" r="6" fill="#E11D48"/>
      <path d="M58 18 L64 16 L61 22" fill="#16A34A"/>
      <circle cx="61" cy="23" r="0.8" fill="#FEF08A"/>
      <circle cx="64" cy="21" r="0.8" fill="#FEF08A"/>
      <!-- Whipped Cream Swirl -->
      <path d="M34 36 C34 26 42 22 50 22 C58 22 66 26 66 36 Z" fill="#FFF1F2"/>
      <!-- Pink Milkshake Glass -->
      <path d="M32 36 L38 84 C38 86 42 86 50 86 C58 86 62 86 62 84 L68 36 Z" fill="#FB7185"/>
      <!-- Strawberry syrup drizzles -->
      <path d="M36 42 Q42 50 38 60 Q34 70 40 76" stroke="#E11D48" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"/>
      <!-- Highlights -->
      <path d="M35 40 L39 80" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
    </svg>
  `
};

// Application State
const appState = {
  currentTab: 'home', // 'home' | 'saved' | 'cart' | 'offers' | 'profile'
  searchQuery: '',
  activeCategory: 'All',
  selectedAddress: {
    label: 'Home',
    full: '12 Jalan Ampang, Kuala Lumpur',
    city: 'Kuala Lumpur',
    icon: '🏠'
  },
  savedAddresses: [
    { id: 'addr-1', label: 'Home', full: '12 Jalan Ampang, Kuala Lumpur', default: true },
    { id: 'addr-2', label: 'Office', full: 'Level 38, Petronas Tower 2, KLCC', default: false },
    { id: 'addr-3', label: 'Gym', full: 'Fitness First, The Gardens Mall, Mid Valley', default: false }
  ],
  cart: [
    {
      id: 'cart-1',
      dishId: 'dish-burger-1',
      name: 'Cheese Burger',
      price: 4.99,
      quantity: 1,
      svg: 'burger',
      options: ['Double Cheddar', 'No Pickles']
    }
  ],
  appliedCoupon: null, // { code: 'FOODIE30', discountPercent: 30 } or { code: 'FREESHIP', freeShipping: true }
  driverTip: 2.00,
  favorites: ['dish-sushi-1', 'dish-maki-2', 'dish-chicken-4'],
  activeOrder: null, // Holds live order simulation when placed
  deviceMode: 'mobile', // 'mobile' (iPhone simulator frame) or 'fullscreen'
  
  // Categories
  categories: [
    { id: 'All', name: 'All', svg: 'burger', count: 12 },
    { id: 'Burger', name: 'Burger', svg: 'burger', count: 4 },
    { id: 'Pizza', name: 'Pizza', svg: 'pizza', count: 3 },
    { id: 'Sushi', name: 'Sushi', svg: 'sushi', count: 4 },
    { id: 'Chicken', name: 'Chicken', svg: 'chicken', count: 3 },
    { id: 'Ramen', name: 'Ramen', svg: 'ramen', count: 2 },
    { id: 'Drinks', name: 'Drinks', svg: 'cola', count: 4 }
  ],

  // Order Again list
  orderAgain: [
    {
      id: 'oa-1',
      dishId: 'dish-burger-1',
      name: 'Cheese Burger',
      timeAgo: 'Yesterday',
      price: 4.99,
      svg: 'burger',
      calories: 520
    },
    {
      id: 'oa-2',
      dishId: 'dish-ramen-1',
      name: 'Tonkotsu Ramen',
      timeAgo: '3 days ago',
      price: 12.50,
      svg: 'ramen',
      calories: 680
    },
    {
      id: 'oa-3',
      dishId: 'dish-pizza-1',
      name: 'Pepperoni Feast',
      timeAgo: '5 days ago',
      price: 14.90,
      svg: 'pizza',
      calories: 720
    }
  ],

  // Deals
  deals: [
    {
      id: 'deal-1',
      tag: 'YOUR WHOLE ORDER',
      highlight: '30% OFF',
      code: 'FOODIE30',
      description: 'Min order $15. Max discount $10',
      applied: false,
      bannerBg: 'from-amber-950 via-zinc-900 to-black',
      dishSvg: 'pizza'
    },
    {
      id: 'deal-2',
      tag: 'DELIVERY FEE',
      highlight: 'FREE',
      code: 'FREESHIP',
      description: 'Zero delivery fee on all orders today',
      applied: false,
      bannerBg: 'from-zinc-950 via-emerald-950 to-zinc-900',
      dishSvg: 'rider'
    }
  ],

  // Popular Restaurants Near You
  restaurants: [
    {
      id: 'rest-1',
      name: 'Burger Hunt',
      badge: 'Free delivery',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      rating: 4.8,
      cuisines: 'Burgers · American',
      deliveryTime: '15-20 min',
      distance: '1.2 km',
      svg: 'burger',
      bgColor: 'bg-[#F4FAF5]'
    },
    {
      id: 'rest-2',
      name: 'Pizza Italiano',
      badge: '$2.50 delivery',
      badgeColor: 'bg-zinc-100 text-zinc-600 border-zinc-200',
      rating: 4.7,
      cuisines: 'Pizza · Italian',
      deliveryTime: '20-30 min',
      distance: '2.4 km',
      svg: 'pizza',
      bgColor: 'bg-[#FFF9F2]'
    },
    {
      id: 'rest-3',
      name: 'Sakura Tokyo Bistro',
      badge: 'Free delivery',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      rating: 4.9,
      cuisines: 'Sushi · Japanese',
      deliveryTime: '20-25 min',
      distance: '1.8 km',
      svg: 'sushi',
      bgColor: 'bg-[#F2F8FD]'
    }
  ],

  // Fast delivery 15 min or less (Quick Drinks / Snacks)
  fastDelivery: [
    {
      id: 'fast-1',
      dishId: 'dish-drink-1',
      name: 'Classic Cola',
      price: 1.90,
      svg: 'cola',
      calories: 140,
      time: '10 min',
      bgColor: 'bg-[#FAF5F5]'
    },
    {
      id: 'fast-2',
      dishId: 'dish-drink-2',
      name: 'Iced Caramel L...',
      fullName: 'Iced Caramel Latte',
      price: 4.90,
      svg: 'latte',
      calories: 280,
      time: '12 min',
      bgColor: 'bg-[#FAF6EE]'
    },
    {
      id: 'fast-3',
      dishId: 'dish-drink-3',
      name: 'Strawberry Milk...',
      fullName: 'Strawberry Shake',
      price: 3.50,
      svg: 'shake',
      calories: 320,
      time: '12 min',
      bgColor: 'bg-[#FDF2F4]'
    }
  ],

  // Popular right now (2-column grid cards from screenshot)
  popularDishes: [
    {
      id: 'dish-sushi-1',
      name: 'Sushi Bento Box',
      price: 14.90,
      calories: 610,
      prepTime: '25 min',
      svg: 'bento',
      category: 'Sushi',
      bgColor: 'bg-[#EEF7F4]',
      rating: 4.9,
      description: 'Traditional bento box featuring premium salmon nigiri, seasoned sushi rice, edamame beans, and tamagoyaki.'
    },
    {
      id: 'dish-maki-2',
      name: 'Salmon Avocado Maki',
      price: 13.90,
      calories: 420,
      prepTime: '20 min',
      svg: 'sushi',
      category: 'Sushi',
      bgColor: 'bg-[#F1F8EE]',
      rating: 4.8,
      description: '8 pieces of fresh Atlantic salmon rolled with ripe Hass avocado, toasted nori, and tobiko orange roe.'
    },
    {
      id: 'dish-tempura-3',
      name: 'Prawn Tempura',
      price: 11.90,
      calories: 380,
      prepTime: '18 min',
      svg: 'tempura',
      category: 'Sushi',
      bgColor: 'bg-[#FFFBEB]',
      rating: 4.7,
      description: 'Crispy jumbo black tiger prawns fried in airy golden Japanese panko batter, served with tentsuyu dipping sauce.'
    },
    {
      id: 'dish-chicken-4',
      name: 'Crispy Fried Chicken',
      price: 8.49,
      calories: 480,
      prepTime: '15 min',
      svg: 'chicken',
      category: 'Chicken',
      bgColor: 'bg-[#FFF7ED]',
      rating: 4.8,
      description: 'Double-dredged buttermilk drumsticks seasoned with 11 secret herbs and spices, fried to golden perfection.'
    },
    {
      id: 'dish-burger-1',
      name: 'Double Cheese Burger',
      price: 9.99,
      calories: 640,
      prepTime: '15 min',
      svg: 'burger',
      category: 'Burger',
      bgColor: 'bg-[#FEFCE8]',
      rating: 4.9,
      description: 'Two smashed Angus beef patties, double melted Wisconsin cheddar, butter pickles, and signature house sauce.'
    },
    {
      id: 'dish-pizza-1',
      name: 'Woodfire Pepperoni',
      price: 12.90,
      calories: 580,
      prepTime: '20 min',
      svg: 'pizza',
      category: 'Pizza',
      bgColor: 'bg-[#FFF1F2]',
      rating: 4.8,
      description: 'Hand-stretched sourdough base with San Marzano tomatoes, fresh buffalo mozzarella, and spicy beef pepperoni.'
    }
  ]
};

// Quick Toast Notification
function showToast(message, icon = '✅') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'flex items-center gap-2.5 bg-zinc-900 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl border border-zinc-700/60 transform translate-y-3 opacity-0 transition-all duration-200 pointer-events-auto';
  toast.innerHTML = `<span class="text-base">${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  });
  setTimeout(() => {
    toast.classList.add('-translate-y-2', 'opacity-0');
    setTimeout(() => toast.remove(), 250);
  }, 2600);
}

// Render Header Location & Counts
function updateHeader() {
  const locEl = document.getElementById('header-address-text');
  if (locEl) {
    locEl.innerHTML = `<span class="font-extrabold text-white">${appState.selectedAddress.label}</span> <span class="text-emerald-100 font-normal truncate max-w-[190px] inline-block align-bottom">${appState.selectedAddress.full}</span> ⌵`;
  }
  updateBadges();
}

function updateBadges() {
  const cartBadge = document.getElementById('cart-nav-badge');
  const cartCount = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) {
    if (cartCount > 0) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.remove('hidden');
    } else {
      cartBadge.classList.add('hidden');
    }
  }

  const savedBadge = document.getElementById('saved-nav-badge');
  if (savedBadge) {
    if (appState.favorites.length > 0) {
      savedBadge.textContent = appState.favorites.length;
      savedBadge.classList.remove('hidden');
    } else {
      savedBadge.classList.add('hidden');
    }
  }
}

// Render Categories
function renderCategories() {
  const container = document.getElementById('categories-list');
  if (!container) return;

  container.innerHTML = appState.categories.map(cat => {
    const isActive = appState.activeCategory === cat.id;
    return `
      <button 
        onclick="selectCategory('${cat.id}')"
        class="flex flex-col items-center gap-1.5 flex-shrink-0 group focus:outline-none transition-transform active:scale-95"
      >
        <div class="w-14 h-14 rounded-full flex items-center justify-center p-2.5 transition-all duration-200 ${
          isActive 
            ? 'bg-emerald-50 border-2 border-[#23A056] shadow-sm ring-4 ring-emerald-500/10' 
            : 'bg-white border border-gray-100 shadow-sm hover:border-gray-200'
        }">
          <div class="w-8 h-8">
            ${FoodSVGs[cat.svg] || FoodSVGs.burger}
          </div>
        </div>
        <span class="text-xs font-semibold ${
          isActive ? 'text-[#23A056] font-bold' : 'text-gray-600 group-hover:text-gray-900'
        }">${cat.name}</span>
      </button>
    `;
  }).join('');
}

function selectCategory(catId) {
  sounds.playTap();
  appState.activeCategory = catId;
  renderCategories();
  renderPopularDishes();
  showToast(`Filtered by ${catId}`, '🔍');
}

// Render Order Again Cards
function renderOrderAgain() {
  const container = document.getElementById('order-again-list');
  if (!container) return;

  container.innerHTML = appState.orderAgain.map(item => `
    <div class="min-w-[210px] sm:min-w-[230px] bg-white rounded-2xl p-3 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3 flex-shrink-0 hover:shadow-md transition-shadow">
      <div class="w-12 h-12 rounded-xl bg-amber-50/70 p-1 flex items-center justify-center flex-shrink-0">
        ${FoodSVGs[item.svg] || FoodSVGs.burger}
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-gray-900 truncate">${item.name}</h4>
        <p class="text-[11px] text-gray-400 mt-0.5">${item.timeAgo} · <span class="font-bold text-gray-700">$${item.price.toFixed(2)}</span></p>
      </div>
      <button 
        onclick="reorderItem('${item.id}')"
        title="Reorder ${item.name}"
        class="w-8 h-8 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center shadow-md active:scale-90 transition-all flex-shrink-0"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  `).join('');
}

function reorderItem(id) {
  const item = appState.orderAgain.find(o => o.id === id);
  if (!item) return;
  sounds.playAddToCart();
  addToCartByDetails(item.dishId, item.name, item.price, item.svg);
  showToast(`Added ${item.name} to cart!`, '🛒');
}

// Render Deals For You
function renderDeals() {
  const container = document.getElementById('deals-list');
  if (!container) return;

  container.innerHTML = appState.deals.map(deal => {
    const isApplied = appState.appliedCoupon && appState.appliedCoupon.code === deal.code;
    return `
      <div class="min-w-[270px] sm:min-w-[300px] relative overflow-hidden rounded-3xl bg-gradient-to-br ${deal.bannerBg} text-white p-4 shadow-lg flex-shrink-0 flex items-center justify-between border border-zinc-800">
        <div class="z-10 space-y-1 max-w-[170px]">
          <span class="text-[10px] font-extrabold tracking-wider text-emerald-400 uppercase">${deal.tag}</span>
          <h3 class="text-2xl font-black tracking-tight text-white leading-none">${deal.highlight}</h3>
          <p class="text-[10px] text-zinc-400">${deal.description}</p>
          <div class="flex items-center gap-2 pt-2">
            <span class="text-[11px] font-mono font-bold bg-zinc-800/90 text-emerald-300 px-2 py-0.5 rounded-lg border border-emerald-500/20">${deal.code}</span>
            <button 
              onclick="applyCoupon('${deal.code}')"
              class="px-3 py-1 rounded-full text-xs font-bold transition-all shadow ${
                isApplied 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-[#23A056] hover:bg-[#1E8A49] text-white active:scale-95'
              }"
            >
              ${isApplied ? 'Applied ✓' : 'Apply'}
            </button>
          </div>
        </div>
        <div class="w-24 h-24 absolute -right-2 -bottom-2 opacity-90 pointer-events-none transform scale-110">
          ${FoodSVGs[deal.dishSvg] || FoodSVGs.pizza}
        </div>
      </div>
    `;
  }).join('');
}

function applyCoupon(code) {
  if (code === 'FOODIE30') {
    appState.appliedCoupon = { code: 'FOODIE30', discountPercent: 30 };
    sounds.playCouponSuccess();
    showToast('Promo code FOODIE30 applied! (30% OFF)', '🎉');
  } else if (code === 'FREESHIP') {
    appState.appliedCoupon = { code: 'FREESHIP', freeShipping: true };
    sounds.playCouponSuccess();
    showToast('FREESHIP applied! Free Delivery unlocked', '🛵');
  }
  renderDeals();
  updateCartDrawer();
}

// Render Popular Restaurants Near You
function renderRestaurants() {
  const container = document.getElementById('restaurants-list');
  if (!container) return;

  container.innerHTML = appState.restaurants.map(rest => `
    <div class="min-w-[210px] sm:min-w-[230px] bg-white rounded-3xl p-3.5 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between flex-shrink-0 hover:shadow-md transition-all cursor-pointer group" onclick="showToast('Browsing ${rest.name} menu', '🍽️')">
      <!-- Image & Badge Container -->
      <div class="relative w-full h-28 rounded-2xl ${rest.bgColor} flex items-center justify-center p-3 mb-2.5 overflow-hidden">
        <span class="absolute top-2 left-2 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${rest.badgeColor} z-10">
          ${rest.badge}
        </span>
        <div class="w-20 h-20 transform group-hover:scale-105 transition-transform">
          ${FoodSVGs[rest.svg] || FoodSVGs.burger}
        </div>
      </div>
      <!-- Info -->
      <div class="space-y-1">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-bold text-gray-900 group-hover:text-[#23A056] transition-colors">${rest.name}</h4>
          <span class="text-xs font-bold text-amber-500 flex items-center gap-0.5">
            ★ <span class="text-gray-800">${rest.rating}</span>
          </span>
        </div>
        <p class="text-[11px] text-gray-400 font-medium">${rest.cuisines}</p>
        <p class="text-[11px] text-gray-500 font-semibold">${rest.deliveryTime} · ${rest.distance}</p>
      </div>
    </div>
  `).join('');
}

// Render Fast Delivery (15 min or less)
function renderFastDelivery() {
  const container = document.getElementById('fast-delivery-list');
  if (!container) return;

  container.innerHTML = appState.fastDelivery.map(item => `
    <div class="min-w-[140px] sm:min-w-[150px] bg-white rounded-3xl p-3 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between flex-shrink-0 hover:shadow-md transition-shadow">
      <div class="w-full h-24 rounded-2xl ${item.bgColor} flex items-center justify-center p-2 mb-2">
        <div class="w-16 h-16">
          ${FoodSVGs[item.svg] || FoodSVGs.cola}
        </div>
      </div>
      <div class="space-y-0.5">
        <h5 class="text-xs font-bold text-gray-900 truncate" title="${item.fullName || item.name}">${item.name}</h5>
        <p class="text-xs font-bold text-gray-800">$${item.price.toFixed(2)}</p>
      </div>
      <div class="flex items-center justify-end mt-1.5">
        <button 
          onclick="addFastItemToCart('${item.id}')"
          title="Add to cart"
          class="w-7 h-7 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center text-sm font-bold shadow-md active:scale-90 transition-transform"
        >
          +
        </button>
      </div>
    </div>
  `).join('');
}

function addFastItemToCart(fastId) {
  const item = appState.fastDelivery.find(f => f.id === fastId);
  if (!item) return;
  sounds.playAddToCart();
  addToCartByDetails(item.dishId, item.fullName || item.name, item.price, item.svg);
  showToast(`Added ${item.fullName || item.name}!`, '🥤');
}

// Render Popular Right Now (2-Column Grid)
function renderPopularDishes() {
  const container = document.getElementById('popular-dishes-grid');
  if (!container) return;

  let dishes = appState.popularDishes;

  // Filter by category
  if (appState.activeCategory !== 'All') {
    dishes = dishes.filter(d => d.category === appState.activeCategory);
  }

  // Filter by search query
  if (appState.searchQuery.trim()) {
    const q = appState.searchQuery.toLowerCase();
    dishes = dishes.filter(d => 
      d.name.toLowerCase().includes(q) || 
      d.category.toLowerCase().includes(q) ||
      (d.description && d.description.toLowerCase().includes(q))
    );
  }

  if (dishes.length === 0) {
    container.innerHTML = `
      <div class="col-span-2 text-center py-10 bg-white rounded-3xl border border-dashed border-gray-200">
        <span class="text-3xl block mb-2">🍽️</span>
        <h4 class="text-sm font-bold text-gray-700">No dishes found</h4>
        <p class="text-xs text-gray-400 mt-1">Try another category or search keyword</p>
        <button onclick="selectCategory('All')" class="mt-3 px-3 py-1.5 bg-[#23A056] text-white text-xs font-bold rounded-xl shadow-sm">View All Dishes</button>
      </div>
    `;
    return;
  }

  container.innerHTML = dishes.map(dish => {
    const isFav = appState.favorites.includes(dish.id);
    return `
      <div class="bg-white rounded-3xl p-3 border border-gray-100 shadow-[0_2px_14px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-all group">
        <!-- Top header with title, price and favorite -->
        <div class="flex items-start justify-between gap-1 mb-1">
          <div class="min-w-0 flex-1">
            <h4 class="text-xs font-bold text-gray-900 leading-snug truncate" title="${dish.name}">${dish.name}</h4>
            <p class="text-xs font-extrabold text-gray-900 mt-0.5">$${dish.price.toFixed(2)}</p>
          </div>
          <button 
            onclick="toggleFavorite('${dish.id}')"
            title="${isFav ? 'Remove from favorites' : 'Save dish'}"
            class="text-gray-300 hover:text-rose-500 transition-colors p-1 -mr-1 -mt-1 active:scale-125"
          >
            <svg class="w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'fill-none stroke-current'}" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>

        <!-- Center 3D Food Illustration -->
        <div 
          onclick="openDishModal('${dish.id}')"
          class="w-full h-28 rounded-2xl ${dish.bgColor} flex items-center justify-center p-3 my-2 cursor-pointer relative overflow-hidden group-hover:scale-[1.02] transition-transform"
        >
          <div class="w-20 h-20 transform group-hover:scale-105 transition-transform">
            ${FoodSVGs[dish.svg] || FoodSVGs.bento}
          </div>
        </div>

        <!-- Bottom Stats & Add Button -->
        <div class="flex items-center justify-between pt-1">
          <div class="space-y-0.5 text-[10px] text-gray-400 font-medium">
            <p class="flex items-center gap-1">
              <span>🔥</span> <span class="font-semibold text-gray-600">${dish.calories} Calories</span>
            </p>
            <p class="flex items-center gap-1">
              <span>⏱</span> <span>${dish.prepTime}</span>
            </p>
          </div>
          <button 
            onclick="addPopularItemToCart('${dish.id}')"
            title="Add to cart"
            class="w-8 h-8 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center text-base font-bold shadow-md active:scale-90 transition-transform"
          >
            +
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleFavorite(dishId) {
  sounds.playTap();
  const idx = appState.favorites.indexOf(dishId);
  if (idx > -1) {
    appState.favorites.splice(idx, 1);
    showToast('Removed from favorites', '🤍');
  } else {
    appState.favorites.push(dishId);
    showToast('Saved to favorites!', '❤️');
  }
  updateBadges();
  renderPopularDishes();
  if (appState.currentTab === 'saved') {
    renderSavedTab();
  }
}

function addPopularItemToCart(dishId) {
  const dish = appState.popularDishes.find(d => d.id === dishId);
  if (!dish) return;
  sounds.playAddToCart();
  addToCartByDetails(dish.id, dish.name, dish.price, dish.svg);
  showToast(`Added ${dish.name}!`, '🛍️');
}

// Cart Management
function addToCartByDetails(dishId, name, price, svg, options = []) {
  const existing = appState.cart.find(item => item.dishId === dishId && JSON.stringify(item.options) === JSON.stringify(options));
  if (existing) {
    existing.quantity += 1;
  } else {
    appState.cart.push({
      id: 'cart-' + Date.now(),
      dishId,
      name,
      price,
      quantity: 1,
      svg,
      options
    });
  }
  updateBadges();
  updateCartDrawer();
}

function updateCartItemQty(cartItemId, delta) {
  sounds.playTap();
  const idx = appState.cart.findIndex(item => item.id === cartItemId);
  if (idx === -1) return;

  appState.cart[idx].quantity += delta;
  if (appState.cart[idx].quantity <= 0) {
    appState.cart.splice(idx, 1);
    showToast('Item removed from cart', '🗑️');
  }
  updateBadges();
  updateCartDrawer();
}

function calculateCartTotals() {
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let discount = 0;
  let deliveryFee = subtotal > 0 ? 2.50 : 0.00;

  if (appState.appliedCoupon) {
    if (appState.appliedCoupon.discountPercent) {
      discount = subtotal * (appState.appliedCoupon.discountPercent / 100);
      if (discount > 10) discount = 10; // Max discount
    }
    if (appState.appliedCoupon.freeShipping) {
      deliveryFee = 0.00;
    }
  }

  const tax = subtotal * 0.06; // 6% service tax
  const tip = subtotal > 0 ? appState.driverTip : 0.00;
  const total = Math.max(0, subtotal - discount + deliveryFee + tax + tip);

  return { subtotal, discount, deliveryFee, tax, tip, total };
}

function updateCartDrawer() {
  const itemsContainer = document.getElementById('cart-items-container');
  const emptyState = document.getElementById('cart-empty-state');
  const filledState = document.getElementById('cart-filled-state');
  const { subtotal, discount, deliveryFee, tax, tip, total } = calculateCartTotals();

  if (!itemsContainer) return;

  if (appState.cart.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    if (filledState) filledState.classList.add('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  if (filledState) filledState.classList.remove('hidden');

  itemsContainer.innerHTML = appState.cart.map(item => `
    <div class="flex items-center justify-between gap-3 p-3 bg-gray-50/80 rounded-2xl border border-gray-100">
      <div class="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs flex-shrink-0">
        ${FoodSVGs[item.svg] || FoodSVGs.burger}
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-gray-900 truncate">${item.name}</h4>
        <p class="text-[11px] text-[#23A056] font-bold mt-0.5">$${(item.price * item.quantity).toFixed(2)}</p>
        ${item.options && item.options.length > 0 ? `<p class="text-[9px] text-gray-400 truncate">${item.options.join(', ')}</p>` : ''}
      </div>
      <div class="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-gray-200/80 shadow-xs">
        <button onclick="updateCartItemQty('${item.id}', -1)" class="w-5 h-5 rounded-md hover:bg-gray-100 text-gray-600 font-bold text-xs flex items-center justify-center">-</button>
        <span class="text-xs font-bold text-gray-800 min-w-[14px] text-center">${item.quantity}</span>
        <button onclick="updateCartItemQty('${item.id}', 1)" class="w-5 h-5 rounded-md hover:bg-gray-100 text-gray-600 font-bold text-xs flex items-center justify-center">+</button>
      </div>
    </div>
  `).join('');

  // Update Summary Rows
  const elSubtotal = document.getElementById('cart-summary-subtotal');
  const elDiscount = document.getElementById('cart-summary-discount');
  const elDiscountRow = document.getElementById('cart-summary-discount-row');
  const elDelivery = document.getElementById('cart-summary-delivery');
  const elTax = document.getElementById('cart-summary-tax');
  const elTip = document.getElementById('cart-summary-tip');
  const elTotal = document.getElementById('cart-summary-total');

  if (elSubtotal) elSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (elDelivery) elDelivery.textContent = deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`;
  if (elTax) elTax.textContent = `$${tax.toFixed(2)}`;
  if (elTip) elTip.textContent = `$${tip.toFixed(2)}`;
  if (elTotal) elTotal.textContent = `$${total.toFixed(2)}`;

  if (elDiscountRow && elDiscount) {
    if (discount > 0) {
      elDiscountRow.classList.remove('hidden');
      elDiscount.textContent = `-$${discount.toFixed(2)}`;
    } else {
      elDiscountRow.classList.add('hidden');
    }
  }

  // Update coupon pill display
  const couponPill = document.getElementById('cart-applied-coupon-pill');
  if (couponPill) {
    if (appState.appliedCoupon) {
      couponPill.classList.remove('hidden');
      couponPill.innerHTML = `
        <span class="font-mono">${appState.appliedCoupon.code}</span>
        <button onclick="removeCoupon()" class="ml-1 text-emerald-800 hover:text-black">✕</button>
      `;
    } else {
      couponPill.classList.add('hidden');
    }
  }
}

function removeCoupon() {
  appState.appliedCoupon = null;
  sounds.playTap();
  renderDeals();
  updateCartDrawer();
  showToast('Coupon removed', 'ℹ️');
}

function setTip(amount) {
  sounds.playTap();
  appState.driverTip = amount;
  [1, 2, 3, 5].forEach(val => {
    const btn = document.getElementById(`tip-btn-${val}`);
    if (btn) {
      if (val === amount) {
        btn.className = 'flex-1 py-1.5 text-xs font-bold rounded-xl bg-[#23A056] text-white shadow-xs';
      } else {
        btn.className = 'flex-1 py-1.5 text-xs font-bold rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200';
      }
    }
  });
  updateCartDrawer();
}

// Tab Switching
function switchTab(tabName) {
  sounds.playTap();
  appState.currentTab = tabName;

  const tabs = ['home', 'saved', 'cart', 'offers', 'profile'];
  tabs.forEach(tab => {
    const btn = document.getElementById(`tab-btn-${tab}`);
    const view = document.getElementById(`view-${tab}`);
    if (btn) {
      if (tab === tabName) {
        btn.classList.add('text-[#23A056]');
        btn.classList.remove('text-gray-400');
        const indicator = btn.querySelector('.tab-indicator');
        if (indicator) indicator.classList.remove('opacity-0');
      } else {
        btn.classList.remove('text-[#23A056]');
        btn.classList.add('text-gray-400');
        const indicator = btn.querySelector('.tab-indicator');
        if (indicator) indicator.classList.add('opacity-0');
      }
    }
    if (view) {
      if (tab === tabName) {
        view.classList.remove('hidden');
      } else {
        view.classList.add('hidden');
      }
    }
  });

  if (tabName === 'saved') renderSavedTab();
  if (tabName === 'cart') updateCartDrawer();
  if (tabName === 'offers') renderOffersTab();
  if (tabName === 'profile') renderProfileTab();
}

// Render Saved Tab
function renderSavedTab() {
  const container = document.getElementById('saved-items-list');
  if (!container) return;

  const savedDishes = appState.popularDishes.filter(d => appState.favorites.includes(d.id));

  if (savedDishes.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 px-4">
        <span class="text-4xl block mb-3">🤍</span>
        <h3 class="text-base font-bold text-gray-800">Your saved list is empty</h3>
        <p class="text-xs text-gray-400 mt-1 max-w-xs mx-auto">Tap the heart icon on any mouth-watering dish to save it here for fast ordering!</p>
        <button onclick="switchTab('home')" class="mt-4 px-4 py-2 bg-[#23A056] text-white text-xs font-bold rounded-xl shadow-md">Explore Menu</button>
      </div>
    `;
    return;
  }

  container.innerHTML = savedDishes.map(dish => `
    <div class="bg-white rounded-3xl p-3.5 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3">
      <div class="w-16 h-16 rounded-2xl ${dish.bgColor} p-2 flex items-center justify-center flex-shrink-0">
        ${FoodSVGs[dish.svg] || FoodSVGs.bento}
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-gray-900 truncate">${dish.name}</h4>
        <p class="text-[11px] text-gray-400 mt-0.5">${dish.calories} Cal · ${dish.prepTime}</p>
        <p class="text-xs font-extrabold text-[#23A056] mt-1">$${dish.price.toFixed(2)}</p>
      </div>
      <div class="flex items-center gap-2">
        <button 
          onclick="toggleFavorite('${dish.id}')"
          class="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
          title="Remove from saved"
        >
          ✕
        </button>
        <button 
          onclick="addPopularItemToCart('${dish.id}')"
          class="px-3 py-1.5 bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-bold rounded-xl shadow-sm active:scale-95 transition-transform"
        >
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// Render Offers Tab
function renderOffersTab() {
  const container = document.getElementById('offers-items-list');
  if (!container) return;

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Promo 1 -->
      <div class="bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-emerald-200">Exclusive Promo</span>
        <h3 class="text-2xl font-black mt-1">30% OFF Your Order</h3>
        <p class="text-xs text-emerald-100 mt-1">Valid across all restaurants today. Code: FOODIE30</p>
        <button onclick="applyCoupon('FOODIE30'); switchTab('cart')" class="mt-4 px-4 py-2 bg-white text-emerald-800 text-xs font-black rounded-xl shadow-md hover:bg-emerald-50 active:scale-95">
          Apply & Checkout
        </button>
        <div class="w-24 h-24 absolute -right-2 -bottom-2 opacity-80 pointer-events-none">
          ${FoodSVGs.pizza}
        </div>
      </div>

      <!-- Promo 2 -->
      <div class="bg-zinc-900 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden border border-zinc-800">
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-lime-400">Zero Delivery Fee</span>
        <h3 class="text-2xl font-black mt-1">Free Delivery Every Order</h3>
        <p class="text-xs text-zinc-400 mt-1">Enjoy lightning-fast courier delivery on us. Code: FREESHIP</p>
        <button onclick="applyCoupon('FREESHIP'); switchTab('cart')" class="mt-4 px-4 py-2 bg-[#23A056] text-white text-xs font-black rounded-xl shadow-md hover:bg-emerald-600 active:scale-95">
          Apply Voucher
        </button>
        <div class="w-24 h-24 absolute -right-2 -bottom-2 opacity-80 pointer-events-none">
          ${FoodSVGs.rider}
        </div>
      </div>
    </div>
  `;
}

// Render Profile Tab
function renderProfileTab() {
  const container = document.getElementById('profile-content-container');
  if (!container) return;

  container.innerHTML = `
    <div class="space-y-5">
      <!-- User Card -->
      <div class="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center gap-3">
        <div class="w-14 h-14 rounded-2xl bg-emerald-100 p-1 flex items-center justify-center font-bold text-emerald-800 text-xl">
          👨‍💻
        </div>
        <div class="flex-1">
          <h3 class="text-sm font-bold text-gray-900">Alex Chen</h3>
          <p class="text-xs text-gray-400">alex.chen@foodie.io · +60 12-345 6789</p>
          <span class="inline-block mt-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Foodie VIP Member
          </span>
        </div>
      </div>

      <!-- Saved Addresses -->
      <div class="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider">Saved Addresses</h4>
          <button onclick="openAddressModal()" class="text-xs text-[#23A056] font-bold">+ Add New</button>
        </div>
        <div class="space-y-2">
          ${appState.savedAddresses.map(addr => `
            <div onclick="selectAddressById('${addr.id}')" class="p-2.5 rounded-2xl border ${addr.default ? 'border-[#23A056] bg-emerald-50/40' : 'border-gray-100 bg-gray-50/50'} flex items-center justify-between cursor-pointer">
              <div>
                <span class="text-xs font-bold text-gray-800">${addr.label}</span>
                <p class="text-[11px] text-gray-500">${addr.full}</p>
              </div>
              ${addr.default ? '<span class="text-xs text-[#23A056] font-bold">Selected ✓</span>' : ''}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Settings & Support -->
      <div class="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] divide-y divide-gray-100 text-xs font-semibold text-gray-700">
        <div class="py-2.5 flex items-center justify-between cursor-pointer" onclick="showToast('Payment methods: Apple Pay, Visa, GrabPay', '💳')">
          <span class="flex items-center gap-2"><span>💳</span> Payment Methods</span>
          <span class="text-gray-400">›</span>
        </div>
        <div class="py-2.5 flex items-center justify-between cursor-pointer" onclick="showToast('Notifications are enabled', '🔔')">
          <span class="flex items-center gap-2"><span>🔔</span> Push Notifications</span>
          <span class="text-[#23A056]">Active</span>
        </div>
        <div class="py-2.5 flex items-center justify-between cursor-pointer" onclick="showToast('App Version 2.5 (Clean UI Flutter)', '📱')">
          <span class="flex items-center gap-2"><span>✨</span> About Foodie App</span>
          <span class="text-gray-400">v2.5.0</span>
        </div>
      </div>
    </div>
  `;
}

// Modal Controllers
let activeModalDish = null;
let dishModalQuantity = 1;
let selectedModalOptions = [];

function openDishModal(dishId) {
  const dish = appState.popularDishes.find(d => d.id === dishId);
  if (!dish) return;
  sounds.playTap();

  activeModalDish = dish;
  dishModalQuantity = 1;
  selectedModalOptions = [];

  const modal = document.getElementById('dish-detail-modal');
  const title = document.getElementById('modal-dish-title');
  const price = document.getElementById('modal-dish-price');
  const desc = document.getElementById('modal-dish-desc');
  const cals = document.getElementById('modal-dish-cals');
  const time = document.getElementById('modal-dish-time');
  const imgBox = document.getElementById('modal-dish-image-box');
  const qtyEl = document.getElementById('modal-dish-qty');
  const addBtn = document.getElementById('modal-dish-add-btn');

  if (title) title.textContent = dish.name;
  if (price) price.textContent = `$${dish.price.toFixed(2)}`;
  if (desc) desc.textContent = dish.description;
  if (cals) cals.textContent = `${dish.calories} Calories`;
  if (time) time.textContent = dish.prepTime;
  if (qtyEl) qtyEl.textContent = dishModalQuantity;
  if (addBtn) addBtn.textContent = `Add to Cart • $${dish.price.toFixed(2)}`;

  if (imgBox) {
    imgBox.className = `w-full h-40 rounded-3xl ${dish.bgColor} p-4 flex items-center justify-center my-2 shadow-inner`;
    imgBox.innerHTML = `<div class="w-28 h-28">${FoodSVGs[dish.svg] || FoodSVGs.burger}</div>`;
  }

  if (modal) modal.classList.remove('hidden');
}

function updateDishModalQty(delta) {
  sounds.playTap();
  dishModalQuantity = Math.max(1, dishModalQuantity + delta);
  const qtyEl = document.getElementById('modal-dish-qty');
  const addBtn = document.getElementById('modal-dish-add-btn');
  if (qtyEl) qtyEl.textContent = dishModalQuantity;
  if (addBtn && activeModalDish) {
    const total = (activeModalDish.price * dishModalQuantity).toFixed(2);
    addBtn.textContent = `Add to Cart • $${total}`;
  }
}

function confirmAddDishFromModal() {
  if (!activeModalDish) return;
  sounds.playAddToCart();
  
  for (let i = 0; i < dishModalQuantity; i++) {
    addToCartByDetails(
      activeModalDish.id,
      activeModalDish.name,
      activeModalDish.price,
      activeModalDish.svg,
      selectedModalOptions
    );
  }

  closeDishModal();
  showToast(`Added ${dishModalQuantity}x ${activeModalDish.name}!`, '🛍️');
}

function closeDishModal() {
  const modal = document.getElementById('dish-detail-modal');
  if (modal) modal.classList.add('hidden');
  activeModalDish = null;
}

// Address Switcher Modal
function openAddressModal() {
  sounds.playTap();
  const modal = document.getElementById('address-picker-modal');
  const list = document.getElementById('address-modal-items');
  if (!modal || !list) return;

  list.innerHTML = appState.savedAddresses.map(addr => `
    <div 
      onclick="selectAddressById('${addr.id}')"
      class="p-3 rounded-2xl border ${addr.default ? 'border-[#23A056] bg-emerald-50/50' : 'border-gray-200 hover:border-gray-300'} flex items-center justify-between cursor-pointer transition-all"
    >
      <div>
        <h5 class="text-xs font-bold text-gray-900">${addr.label}</h5>
        <p class="text-[11px] text-gray-500 mt-0.5">${addr.full}</p>
      </div>
      <div class="w-5 h-5 rounded-full border ${addr.default ? 'border-[#23A056] bg-[#23A056]' : 'border-gray-300'} flex items-center justify-center text-white text-[10px]">
        ${addr.default ? '✓' : ''}
      </div>
    </div>
  `).join('');

  modal.classList.remove('hidden');
}

function selectAddressById(addrId) {
  sounds.playTap();
  appState.savedAddresses.forEach(a => a.default = (a.id === addrId));
  const selected = appState.savedAddresses.find(a => a.id === addrId);
  if (selected) {
    appState.selectedAddress = {
      label: selected.label,
      full: selected.full,
      city: 'Kuala Lumpur',
      icon: selected.label === 'Home' ? '🏠' : (selected.label === 'Office' ? '🏢' : '📍')
    };
  }
  updateHeader();
  closeAddressModal();
  if (appState.currentTab === 'profile') renderProfileTab();
  showToast(`Delivery location set to ${appState.selectedAddress.label}`, '📍');
}

function closeAddressModal() {
  const modal = document.getElementById('address-picker-modal');
  if (modal) modal.classList.add('hidden');
}

function addNewAddressFromInput() {
  const labelInput = document.getElementById('new-addr-label');
  const fullInput = document.getElementById('new-addr-full');
  if (!labelInput || !fullInput) return;

  const label = labelInput.value.trim() || 'Other';
  const full = fullInput.value.trim();

  if (!full) {
    showToast('Please enter full address', '⚠️');
    return;
  }

  const newId = 'addr-' + Date.now();
  appState.savedAddresses.forEach(a => a.default = false);
  appState.savedAddresses.push({
    id: newId,
    label,
    full,
    default: true
  });

  appState.selectedAddress = { label, full, city: 'Kuala Lumpur', icon: '📍' };
  labelInput.value = '';
  fullInput.value = '';
  updateHeader();
  closeAddressModal();
  if (appState.currentTab === 'profile') renderProfileTab();
  showToast('New address saved & selected!', '✅');
}

// Notification Sheet Modal
function openNotificationsModal() {
  sounds.playTap();
  const modal = document.getElementById('notifications-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeNotificationsModal() {
  const modal = document.getElementById('notifications-modal');
  if (modal) modal.classList.add('hidden');
}

// Place Order Flow & Live Order Tracking
let orderSimulationTimer = null;

function placeOrder() {
  if (appState.cart.length === 0) {
    showToast('Your cart is empty', '🛒');
    return;
  }

  sounds.playOrderCelebration();
  triggerConfetti();

  const orderId = 'FD-' + Math.floor(1000 + Math.random() * 9000);
  const itemsCopy = JSON.parse(JSON.stringify(appState.cart));
  const totals = calculateCartTotals();

  appState.activeOrder = {
    orderId,
    items: itemsCopy,
    totals,
    step: 1, // 1: Confirmed, 2: Kitchen, 3: Courier On The Way, 4: Delivered
    stepLabel: 'Order Confirmed',
    etaMinutes: 18,
    courier: {
      name: 'Ahmad Farhan',
      rating: 4.9,
      vehicle: 'Honda Wave 125X (Plate: WXY 8492)',
      phone: '+60 17-889 2314'
    }
  };

  // Clear cart
  appState.cart = [];
  updateBadges();
  updateCartDrawer();

  // Show Dynamic Island Animation on top
  updateDynamicIslandOrder(appState.activeOrder);

  // Open Live Tracking Modal
  openLiveTrackingModal();

  // Run Order State Machine Simulation
  startOrderSimulation();
}

function updateDynamicIslandOrder(order) {
  const island = document.getElementById('dynamic-island');
  const islandContent = document.getElementById('island-content');
  if (!island || !islandContent) return;

  if (order && order.step < 4) {
    island.className = 'absolute top-2 left-1/2 -translate-x-1/2 w-48 h-7 bg-black rounded-full flex items-center justify-between px-3 text-[10px] text-white font-semibold shadow-lg transition-all duration-300 z-50 cursor-pointer';
    islandContent.innerHTML = `
      <div class="flex items-center gap-1.5 text-emerald-400">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>🛵 Foodie Live</span>
      </div>
      <span class="text-zinc-300 font-bold">${order.etaMinutes}m ETA</span>
    `;
    island.onclick = openLiveTrackingModal;
  } else {
    island.className = 'absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full flex items-center justify-center transition-all duration-300 z-50';
    islandContent.innerHTML = `<div class="w-2.5 h-2.5 rounded-full bg-zinc-800/80"></div>`;
    island.onclick = null;
  }
}

function startOrderSimulation() {
  if (orderSimulationTimer) clearInterval(orderSimulationTimer);

  orderSimulationTimer = setInterval(() => {
    if (!appState.activeOrder) {
      clearInterval(orderSimulationTimer);
      return;
    }

    if (appState.activeOrder.step === 1) {
      appState.activeOrder.step = 2;
      appState.activeOrder.stepLabel = 'Kitchen Preparing Your Meal';
      appState.activeOrder.etaMinutes = 15;
      renderTrackingState();
      updateDynamicIslandOrder(appState.activeOrder);
      showToast('Kitchen started preparing your food! 👨‍🍳', '🍳');
    } else if (appState.activeOrder.step === 2) {
      appState.activeOrder.step = 3;
      appState.activeOrder.stepLabel = 'Ahmad is on the way with your food';
      appState.activeOrder.etaMinutes = 10;
      renderTrackingState();
      updateDynamicIslandOrder(appState.activeOrder);
      showToast('Ahmad picked up your order! 🛵', '💨');
    } else if (appState.activeOrder.step === 3) {
      appState.activeOrder.step = 4;
      appState.activeOrder.stepLabel = 'Order Delivered! Enjoy your meal 😋';
      appState.activeOrder.etaMinutes = 0;
      renderTrackingState();
      updateDynamicIslandOrder(null);
      showToast('Your order has arrived! Enjoy! 🎉', '🥳');
      clearInterval(orderSimulationTimer);
    }
  }, 9000);
}

function openLiveTrackingModal() {
  if (!appState.activeOrder) return;
  sounds.playTap();
  renderTrackingState();
  const modal = document.getElementById('live-tracking-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeLiveTrackingModal() {
  const modal = document.getElementById('live-tracking-modal');
  if (modal) modal.classList.add('hidden');
}

function renderTrackingState() {
  const order = appState.activeOrder;
  if (!order) return;

  const idEl = document.getElementById('tracker-order-id');
  const stepLabelEl = document.getElementById('tracker-status-label');
  const etaEl = document.getElementById('tracker-eta-timer');
  const driverNameEl = document.getElementById('tracker-driver-name');
  const driverVehicleEl = document.getElementById('tracker-driver-vehicle');
  const stepsContainer = document.getElementById('tracker-steps-timeline');
  const scooterMarker = document.getElementById('tracker-scooter-marker');

  if (idEl) idEl.textContent = `Order #${order.orderId}`;
  if (stepLabelEl) stepLabelEl.textContent = order.stepLabel;
  if (etaEl) etaEl.textContent = order.step === 4 ? 'Delivered' : `${order.etaMinutes} mins`;
  if (driverNameEl) driverNameEl.textContent = order.courier.name;
  if (driverVehicleEl) driverVehicleEl.textContent = order.courier.vehicle;

  // Move scooter marker on map
  if (scooterMarker) {
    if (order.step === 1) scooterMarker.style.left = '15%';
    else if (order.step === 2) scooterMarker.style.left = '35%';
    else if (order.step === 3) scooterMarker.style.left = '65%';
    else if (order.step === 4) scooterMarker.style.left = '88%';
  }

  // Render Step Timeline Indicators
  if (stepsContainer) {
    const steps = [
      { num: 1, title: 'Order Confirmed', sub: 'Restaurant accepted order' },
      { num: 2, title: 'Preparing in Kitchen', sub: 'Fresh ingredients being cooked' },
      { num: 3, title: 'Courier on Route', sub: 'Ahmad is speeding your way' },
      { num: 4, title: 'Delivered', sub: 'Drop-off at your door' }
    ];

    stepsContainer.innerHTML = steps.map(s => {
      const isDone = order.step >= s.num;
      const isCurrent = order.step === s.num;
      return `
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 ${
            isDone 
              ? 'bg-[#23A056] text-white shadow-sm' 
              : 'bg-gray-100 text-gray-400'
          } ${isCurrent ? 'ring-4 ring-emerald-500/20 animate-pulse' : ''}">
            ${isDone ? '✓' : s.num}
          </div>
          <div>
            <h5 class="text-xs font-bold ${isDone ? 'text-gray-900' : 'text-gray-400'}">${s.title}</h5>
            <p class="text-[10px] text-gray-400">${s.sub}</p>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Confetti burst for placing orders
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#22C55E', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

  for (let i = 0; i < 75; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.7) * 14,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }

  let animationFrame;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.alpha -= 0.015;
      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }
  animate();
}

// Live Search Input handler
function handleSearchInput(val) {
  appState.searchQuery = val;
  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) {
    if (val.trim()) {
      clearBtn.classList.remove('hidden');
    } else {
      clearBtn.classList.add('hidden');
    }
  }
  renderPopularDishes();
}

function clearSearch() {
  sounds.playTap();
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  appState.searchQuery = '';
  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderPopularDishes();
}

// Device View Mode Toggle (iPhone Frame vs Fullscreen Responsive)
function toggleDeviceMode(mode) {
  sounds.playTap();
  appState.deviceMode = mode;
  const phoneFrame = document.getElementById('iphone-chassis');
  const btnMobile = document.getElementById('view-toggle-mobile');
  const btnDesktop = document.getElementById('view-toggle-desktop');

  if (mode === 'mobile') {
    if (phoneFrame) {
      phoneFrame.className = 'w-full max-w-[420px] h-[890px] rounded-[52px] bg-black p-3.5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] border-[8px] border-zinc-800 relative flex flex-col overflow-hidden my-4 transition-all duration-300';
    }
    if (btnMobile) btnMobile.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#23A056] text-white shadow-sm flex items-center gap-1.5';
    if (btnDesktop) btnDesktop.className = 'px-3 py-1.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center gap-1.5';
  } else {
    if (phoneFrame) {
      phoneFrame.className = 'w-full max-w-2xl min-h-[92vh] rounded-3xl bg-white p-0 shadow-2xl border border-gray-200 relative flex flex-col overflow-hidden my-4 transition-all duration-300';
    }
    if (btnDesktop) btnDesktop.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-[#23A056] text-white shadow-sm flex items-center gap-1.5';
    if (btnMobile) btnMobile.className = 'px-3 py-1.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center gap-1.5';
  }
}

// Sound Mute Toggle
function toggleSound() {
  sounds.enabled = !sounds.enabled;
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    soundBtn.innerHTML = sounds.enabled ? '🔊' : '🔇';
    soundBtn.title = sounds.enabled ? 'Sound Effects Enabled' : 'Sound Effects Muted';
  }
  showToast(sounds.enabled ? 'Sound effects turned ON' : 'Sound effects muted', sounds.enabled ? '🔊' : '🔇');
}

// Quick jump to fast delivery items from hero CTA
function heroOrderNow() {
  sounds.playTap();
  const el = document.getElementById('section-popular-dishes');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  showToast('Showing popular dishes with fast 18m delivery!', '⚡');
}

// Initialization on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  // Populate UI
  updateHeader();
  renderCategories();
  renderOrderAgain();
  renderDeals();
  renderRestaurants();
  renderFastDelivery();
  renderPopularDishes();
  updateCartDrawer();
  updateBadges();

  // Insert Rider SVG into Hero Banner
  const heroRiderBox = document.getElementById('hero-rider-illustration');
  if (heroRiderBox) {
    heroRiderBox.innerHTML = FoodSVGs.rider;
  }
});
