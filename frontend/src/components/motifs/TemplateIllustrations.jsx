import React from 'react';

// 1. Lord Ganesha seated with Turmeric Haldi bowls & mango leaves (matching uploaded template)
export function GaneshaHaldiIllustration({ className = "w-56 h-56" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Green Mango/Ashoka Foliage Background */}
        <path d="M55 155 C25 130 22 95 45 75 C55 100 62 130 70 155 Z" fill="#5D8A3E" opacity="0.85" />
        <path d="M68 145 C40 110 45 72 68 55 C74 85 78 118 82 145 Z" fill="#76A34E" />
        <path d="M185 155 C215 130 218 95 195 75 C185 100 178 130 170 155 Z" fill="#5D8A3E" opacity="0.85" />
        <path d="M172 145 C200 110 195 72 172 55 C166 85 162 118 158 145 Z" fill="#76A34E" />

        {/* Lotus Seat Cushion */}
        <ellipse cx="120" cy="175" rx="68" ry="14" fill="#E8A317" opacity="0.35" />
        <path d="M62 166 Q120 185 178 166 Q168 182 120 185 Q72 182 62 166 Z" fill="#C5A15B" />

        {/* Dhoti (Yellow / Turmeric Gold) */}
        <path d="M78 140 C68 158 78 172 105 170 L135 170 C162 172 172 158 162 140 C152 128 88 128 78 140 Z" fill="#F2B705" stroke="#B37D00" strokeWidth="1.5" />
        <path d="M105 138 Q120 165 135 138" stroke="#D98A00" strokeWidth="1.5" fill="none" />

        {/* Torso & Maroon Silk Angavastram */}
        <ellipse cx="120" cy="116" rx="30" ry="26" fill="#F9D5BA" stroke="#D49A73" strokeWidth="1.5" />
        <path d="M92 104 C98 125 135 135 150 112 L144 98 C126 112 102 104 96 96 Z" fill="#8A1C2D" />
        <path d="M98 100 Q120 115 142 100" stroke="#C5A15B" strokeWidth="2" fill="none" />

        {/* Arms */}
        <path d="M92 106 C76 112 72 126 84 134 C90 138 96 132 96 124" fill="#F9D5BA" stroke="#D49A73" strokeWidth="1.5" />
        <path d="M148 106 C164 112 168 126 156 134 C150 138 144 132 144 124" fill="#F9D5BA" stroke="#D49A73" strokeWidth="1.5" />

        {/* Ears */}
        <path d="M92 66 C74 60 66 80 76 92 C84 98 92 90 95 84 Z" fill="#F7C5A3" stroke="#D49A73" strokeWidth="1.5" />
        <path d="M148 66 C166 60 174 80 164 92 C156 98 148 90 145 84 Z" fill="#F7C5A3" stroke="#D49A73" strokeWidth="1.5" />

        {/* Head */}
        <circle cx="120" cy="76" r="24" fill="#F9D5BA" stroke="#D49A73" strokeWidth="1.5" />

        {/* Crown (Mukut) */}
        <path d="M100 56 L106 38 L113 48 L120 26 L127 48 L134 38 L140 56 Z" fill="#D4AF37" stroke="#996515" strokeWidth="1.2" />
        <rect x="98" y="54" width="44" height="7" rx="3" fill="#B63B2E" stroke="#D4AF37" strokeWidth="1.2" />
        <circle cx="120" cy="44" r="3" fill="#B63B2E" />

        {/* Eyes & Tilak */}
        <circle cx="111" cy="73" r="2.2" fill="#2D160C" />
        <circle cx="129" cy="73" r="2.2" fill="#2D160C" />
        <path d="M120 60 L120 68 M117 62 Q120 66 123 62" stroke="#B63B2E" strokeWidth="1.8" strokeLinecap="round" />

        {/* Trunk */}
        <path d="M115 78 C115 92 117 104 123 108 C129 112 135 108 134 102 C133 98 128 98 127 102" fill="#F9D5BA" stroke="#D49A73" strokeWidth="2.5" strokeLinecap="round" />
        {/* Tusks */}
        <path d="M109 84 L103 88" stroke="#FFF9EF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M131 84 L135 87" stroke="#FFF9EF" strokeWidth="2.2" strokeLinecap="round" />

        {/* Left Brass Bowl filled with Bright Turmeric Haldi */}
        <path d="M58 158 Q80 132 102 158 Z" fill="#F2B705" />
        <path d="M54 158 C54 176 106 176 106 158 Z" fill="#B38B42" stroke="#7A5B21" strokeWidth="1.5" />
        <ellipse cx="80" cy="158" rx="26" ry="4" fill="#DCC38A" />

        {/* Right Brass Bowl filled with Bright Turmeric Haldi */}
        <path d="M142 162 Q160 140 178 162 Z" fill="#E07A28" />
        <path d="M138 162 C138 178 182 178 182 162 Z" fill="#B38B42" stroke="#7A5B21" strokeWidth="1.5" />
        <ellipse cx="160" cy="162" rx="22" ry="3.5" fill="#DCC38A" />

        {/* Marigold Flower Accents */}
        <circle cx="118" cy="176" r="5" fill="#E8A317" />
        <circle cx="129" cy="179" r="4" fill="#E07A28" />
        <circle cx="107" cy="179" r="4" fill="#E07A28" />
      </svg>
    </div>
  );
}

// 2. Traditional Mehndi Celebration Illustration (matching uploaded template)
export function MehndiIllustration({ className = "w-56 h-56" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Green Mango/Henna Foliage */}
        <path d="M55 150 C28 122 30 85 52 65 C60 95 65 125 72 150 Z" fill="#5D8A3E" opacity="0.85" />
        <path d="M72 145 C48 108 55 72 78 52 C82 82 84 115 86 145 Z" fill="#76A34E" />
        <path d="M185 150 C212 122 210 85 188 65 C180 95 175 125 168 150 Z" fill="#5D8A3E" opacity="0.85" />
        <path d="M168 145 C192 108 185 72 162 52 C158 82 156 115 154 145 Z" fill="#76A34E" />

        {/* Floor Cushion */}
        <ellipse cx="120" cy="178" rx="68" ry="12" fill="#C5A15B" opacity="0.45" />

        {/* Cross-legged Traditional Kurta & Pajama */}
        <path d="M74 152 C70 168 85 176 120 176 C155 176 170 168 166 152 C154 144 86 144 74 152 Z" fill="#F5EBDC" stroke="#C5A15B" strokeWidth="1.5" />
        {/* Kurta Body */}
        <path d="M90 100 C84 125 82 150 92 156 L148 156 C158 150 156 125 150 100 C140 94 100 94 90 100 Z" fill="#FFF9EF" stroke="#D4AF37" strokeWidth="1.5" />
        {/* Maroon Embroidered Stole (Dupatta) */}
        <path d="M132 96 L146 98 L142 152 L126 152 Z" fill="#8A1C2D" />
        <path d="M136 98 L134 150" stroke="#C5A15B" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Left Arm resting */}
        <path d="M148 102 C164 114 166 138 148 148" stroke="#D4AF37" strokeWidth="1.5" fill="#FFF9EF" />
        <circle cx="144" cy="148" r="6" fill="#F4C7A1" />

        {/* Raised Right Hand Showing Intricate Mehndi Design */}
        <path d="M92 104 C76 112 72 128 80 134 L86 122" stroke="#D4AF37" strokeWidth="1.5" fill="#FFF9EF" />
        <ellipse cx="80" cy="108" rx="9" ry="12" fill="#F4C7A1" stroke="#D49A73" strokeWidth="1.2" />
        {/* Mehndi Mandala Dot on Palm */}
        <circle cx="80" cy="109" r="3.5" fill="#6E2C1A" />
        <circle cx="80" cy="109" r="5.5" stroke="#6E2C1A" strokeWidth="1" strokeDasharray="1.5 1.5" fill="none" />

        {/* Head & Hair & Beard */}
        <circle cx="120" cy="70" r="21" fill="#F4C7A1" stroke="#D49A73" strokeWidth="1.5" />
        <path d="M99 66 C99 46 141 46 141 66 C135 56 105 56 99 66 Z" fill="#2B1B17" />
        {/* Beard */}
        <path d="M101 74 C101 90 139 90 139 74 C134 82 106 82 101 74 Z" fill="#2B1B17" />
        {/* Eyes & Smile */}
        <circle cx="112" cy="68" r="2" fill="#2B1B17" />
        <circle cx="128" cy="68" r="2" fill="#2B1B17" />
        <path d="M115 78 Q120 82 125 78" stroke="#FFF9EF" strokeWidth="1.8" strokeLinecap="round" />

        {/* Decorative Mehndi Cone */}
        <g transform="translate(172, 148) rotate(-25)">
          <polygon points="0,12 36,2 36,22" fill="#5D8A3E" stroke="#3B5C25" strokeWidth="1.2" />
          <rect x="33" y="2" width="5" height="20" rx="1" fill="#C5A15B" />
          <circle cx="-3" cy="12" r="2" fill="#6E2C1A" />
        </g>

        {/* Marigolds */}
        <circle cx="95" cy="176" r="4.5" fill="#E8A317" />
        <circle cx="152" cy="175" r="4" fill="#E07A28" />
      </svg>
    </div>
  );
}

// 3. Royal Indian Couple Illustration for Grand Party / Wedding (matching uploaded template)
export function GrandPartyCoupleIllustration({ className = "w-56 h-56" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Green Decorative Foliage */}
        <path d="M52 175 C28 145 30 110 50 92 C58 120 62 148 68 175 Z" fill="#5D8A3E" opacity="0.85" />
        <path d="M188 175 C212 145 210 110 190 92 C182 120 178 148 172 175 Z" fill="#5D8A3E" opacity="0.85" />

        {/* Ground Mat */}
        <ellipse cx="120" cy="188" rx="68" ry="10" fill="#5D8A3E" opacity="0.3" />
        <ellipse cx="120" cy="186" rx="58" ry="7" fill="#C5A15B" opacity="0.5" />

        {/* GROOM (Left) */}
        {/* Legs */}
        <rect x="76" y="138" width="11" height="44" rx="4" fill="#F5EBDC" />
        <rect x="91" y="138" width="11" height="44" rx="4" fill="#F5EBDC" />
        {/* Sherwani */}
        <path d="M70 88 C66 112 68 142 74 146 L104 146 C110 142 112 112 108 88 Z" fill="#FFF9EF" stroke="#D4AF37" strokeWidth="1.5" />
        {/* Maroon Stole */}
        <path d="M72 88 L84 88 L82 146 L70 146 Z" fill="#8A1C2D" />
        {/* Groom Head */}
        <circle cx="89" cy="64" r="18" fill="#F4C7A1" stroke="#D49A73" strokeWidth="1.2" />
        <path d="M71 60 C71 42 107 42 107 60 C100 52 78 52 71 60 Z" fill="#2B1B17" />
        <path d="M73 68 C73 82 105 82 105 68 C100 74 78 74 73 68 Z" fill="#2B1B17" />
        <circle cx="83" cy="62" r="1.8" fill="#2B1B17" />
        <circle cx="95" cy="62" r="1.8" fill="#2B1B17" />

        {/* BRIDE (Right) */}
        {/* Bridal Red & Gold Chunri Veil */}
        <path d="M122 52 C110 75 104 145 108 182 L174 182 C178 145 172 75 160 52 C148 44 134 44 122 52 Z" fill="#B63B2E" stroke="#D4AF37" strokeWidth="2" />
        {/* Bridal Lehenga Skirt */}
        <path d="M126 112 L156 112 L168 182 L114 182 Z" fill="#9E1B24" stroke="#E8A317" strokeWidth="1.5" />
        {/* Gold Borders on Lehenga */}
        <path d="M116 174 L166 174" stroke="#E8A317" strokeWidth="3" strokeDasharray="4 3" />
        {/* Bridal Choli */}
        <path d="M127 88 L155 88 L156 112 L126 112 Z" fill="#C4252E" stroke="#E8A317" strokeWidth="1.2" />
        {/* Necklace */}
        <path d="M132 88 Q141 98 150 88" stroke="#F2B705" strokeWidth="2.5" fill="none" />
        {/* Bride Head */}
        <circle cx="141" cy="68" r="16" fill="#F9D5BA" stroke="#D49A73" strokeWidth="1.2" />
        {/* Hair & Maang Tikka */}
        <path d="M125 66 C125 50 157 50 157 66 C150 56 132 56 125 66 Z" fill="#2B1B17" />
        <line x1="141" y1="50" x2="141" y2="57" stroke="#E8A317" strokeWidth="1.5" />
        <circle cx="141" cy="58" r="2.2" fill="#E8A317" />
        {/* Eyes & Smile */}
        <circle cx="135" cy="68" r="1.8" fill="#2B1B17" />
        <circle cx="147" cy="68" r="1.8" fill="#2B1B17" />
        <path d="M137 75 Q141 78 145 75" stroke="#B63B2E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
