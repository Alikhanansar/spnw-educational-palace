import React from 'react';

/**
 * Crisp educational composition for the /courses Hero section:
 * Stacked English, Computer, and Tuition Classes books topped with a graduation cap
 * and an SPNW desk pencil holder.
 */
export function CoursesHeroIllustration() {
  return (
    <svg
      viewBox="0 0 640 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Stacked educational books labeled English, Computer, and Tuition Classes topped with a graduation cap and SPNW pencil holder"
      className="w-full max-w-[540px] h-auto mx-auto select-none drop-shadow-[0_22px_38px_rgba(4,12,30,0.45)]"
    >
      <defs>
        <radialGradient id="heroDeskGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#F5C542" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#1E3A8A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0B1B3D" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="deskSurface" x1="40" y1="362" x2="600" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2414" />
          <stop offset="45%" stopColor="#6E4423" />
          <stop offset="100%" stopColor="#2B1A0E" />
        </linearGradient>

        <linearGradient id="deskTopEdge" x1="40" y1="362" x2="600" y2="362" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C5930" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#D69A5B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8C5930" stopOpacity="0.2" />
        </linearGradient>

        {/* Book 3 (Bottom): Tuition Classes - Gold */}
        <linearGradient id="tuitionSpine" x1="110" y1="296" x2="110" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD85E" />
          <stop offset="55%" stopColor="#F5C542" />
          <stop offset="100%" stopColor="#C9971A" />
        </linearGradient>
        <linearGradient id="tuitionSide" x1="395" y1="296" x2="455" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3EBD8" />
          <stop offset="100%" stopColor="#D8CCB2" />
        </linearGradient>

        {/* Book 2 (Middle): Computer - Royal Blue */}
        <linearGradient id="computerSpine" x1="125" y1="234" x2="125" y2="294" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B6CB0" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="computerSide" x1="378" y1="234" x2="438" y2="294" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>

        {/* Book 1 (Top): English - Deep Navy */}
        <linearGradient id="englishSpine" x1="145" y1="172" x2="145" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B366B" />
          <stop offset="55%" stopColor="#10244D" />
          <stop offset="100%" stopColor="#091632" />
        </linearGradient>
        <linearGradient id="englishSide" x1="365" y1="172" x2="425" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE3EE" />
        </linearGradient>

        {/* Graduation Cap */}
        <linearGradient id="capTop" x1="170" y1="70" x2="380" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="50%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#050B18" />
        </linearGradient>
        <linearGradient id="capCrown" x1="215" y1="128" x2="345" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#091224" />
        </linearGradient>
        <linearGradient id="goldTassel" x1="340" y1="110" x2="352" y2="225" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="60%" stopColor="#F5C542" />
          <stop offset="100%" stopColor="#B88414" />
        </linearGradient>

        {/* Ceramic Cup */}
        <linearGradient id="cupBody" x1="476" y1="248" x2="572" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* Ambient Library Glow */}
      <ellipse cx="315" cy="235" rx="255" ry="175" fill="url(#heroDeskGlow)" />

      {/* Subtle Library Bookshelf Backdrop Hints */}
      <g opacity="0.16">
        <rect x="65" y="45" width="510" height="8" rx="4" fill="#94A3B8" />
        <rect x="85" y="53" width="24" height="82" rx="3" fill="#64748B" />
        <rect x="114" y="64" width="20" height="71" rx="3" fill="#475569" />
        <rect x="139" y="57" width="26" height="78" rx="3" fill="#64748B" />
        <rect x="462" y="55" width="22" height="80" rx="3" fill="#64748B" />
        <rect x="489" y="66" width="24" height="69" rx="3" fill="#475569" />
        <rect x="518" y="52" width="28" height="83" rx="3" fill="#64748B" />
        <rect x="65" y="135" width="510" height="8" rx="4" fill="#94A3B8" />
      </g>

      {/* Subtle Gold Sparkle Accents */}
      <circle cx="112" cy="116" r="3" fill="#F5C542" opacity="0.7" />
      <circle cx="432" cy="84" r="2.5" fill="#F5C542" opacity="0.55" />
      <circle cx="578" cy="176" r="3" fill="#F5C542" opacity="0.5" />

      {/* Study Desk Surface */}
      <path d="M40 364C40 361.791 41.7909 360 44 360H596C598.209 360 600 361.791 600 364V386C600 392.627 594.627 398 588 398H52C45.3726 398 40 392.627 40 386V364Z" fill="url(#deskSurface)" />
      <rect x="40" y="360" width="560" height="3" rx="1.5" fill="url(#deskTopEdge)" />

      {/* Ground Contact Shadows */}
      <ellipse cx="275" cy="361" rx="185" ry="7" fill="#040B1A" opacity="0.55" />
      <ellipse cx="524" cy="361" rx="58" ry="6" fill="#040B1A" opacity="0.5" />

      {/* =========================================================
          BOOK 3 (Bottom): TUITION CLASSES (Gold)
          ========================================================= */}
      <g>
        {/* Top Cover Edge */}
        <path d="M98 296L398 296L446 312L142 312L98 296Z" fill="#B88714" />
        {/* Pages Block on Right */}
        <path d="M398 298L443 313V355L398 358V298Z" fill="url(#tuitionSide)" />
        {/* Page Lines */}
        <path d="M404 316L438 320M404 328L438 331M404 340L438 342" stroke="#C4B699" strokeWidth="1.2" strokeLinecap="round" />
        {/* Spine Front Face */}
        <rect x="96" y="296" width="302" height="64" rx="10" fill="url(#tuitionSpine)" />
        <rect x="96" y="296" width="302" height="64" rx="10" stroke="#FFE68A" strokeOpacity="0.6" strokeWidth="1.5" />
        {/* Spine Decorative Bands */}
        <rect x="114" y="297" width="8" height="62" fill="#0B1B3D" fillOpacity="0.14" />
        <rect x="372" y="297" width="8" height="62" fill="#0B1B3D" fillOpacity="0.14" />
        {/* Book Label */}
        <text
          x="247"
          y="335"
          textAnchor="middle"
          fill="#0B1B3D"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="1.6"
        >
          TUITION CLASSES
        </text>
      </g>

      {/* =========================================================
          BOOK 2 (Middle): COMPUTER (Royal Blue)
          ========================================================= */}
      <g>
        {/* Top Cover Edge */}
        <path d="M116 234L384 234L428 249L156 249L116 234Z" fill="#17387E" />
        {/* Pages Block on Right */}
        <path d="M384 236L425 250V291L384 294V236Z" fill="url(#computerSide)" />
        <path d="M390 253L420 257M390 265L420 268M390 277L420 279" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
        {/* Spine Front Face */}
        <rect x="114" y="234" width="270" height="62" rx="10" fill="url(#computerSpine)" />
        <rect x="114" y="234" width="270" height="62" rx="10" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.5" />
        {/* Spine Decorative Bands */}
        <rect x="132" y="235" width="7" height="60" fill="#FFFFFF" fillOpacity="0.14" />
        <rect x="358" y="235" width="7" height="60" fill="#FFFFFF" fillOpacity="0.14" />
        {/* Book Label */}
        <text
          x="249"
          y="272"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="2"
        >
          COMPUTER
        </text>
      </g>

      {/* =========================================================
          BOOK 1 (Top): ENGLISH (Deep Navy)
          ========================================================= */}
      <g>
        {/* Top Cover Edge */}
        <path d="M134 174L368 174L410 188L172 188L134 174Z" fill="#234385" />
        {/* Pages Block on Right */}
        <path d="M368 176L408 189V229L368 232V176Z" fill="url(#englishSide)" />
        <path d="M374 193L403 196M374 205L403 207M374 217L403 219" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
        {/* Spine Front Face */}
        <rect x="132" y="174" width="236" height="60" rx="10" fill="url(#englishSpine)" />
        <rect x="132" y="174" width="236" height="60" rx="10" stroke="#F5C542" strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Gold Spine Trim */}
        <rect x="148" y="175" width="5" height="58" fill="#F5C542" fillOpacity="0.85" />
        <rect x="345" y="175" width="5" height="58" fill="#F5C542" fillOpacity="0.85" />
        {/* Book Label */}
        <text
          x="250"
          y="211"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="2.4"
        >
          ENGLISH
        </text>
      </g>

      {/* =========================================================
          GRADUATION CAP (Resting on English Book)
          ========================================================= */}
      <g>
        {/* Shadow on top book */}
        <ellipse cx="255" cy="173" rx="68" ry="6" fill="#040B1A" opacity="0.55" />
        {/* Crown / Skullcap */}
        <path d="M196 128H314V162C314 170 288 176 255 176C222 176 196 170 196 162V128Z" fill="url(#capCrown)" />
        <path d="M196 158C196 165 222 171 255 171C288 171 314 165 314 158" stroke="#F5C542" strokeOpacity="0.35" strokeWidth="1.5" />
        {/* Mortarboard Diamond Top */}
        <path d="M255 68L382 104L255 142L128 104L255 68Z" fill="url(#capTop)" stroke="#334155" strokeWidth="1.5" />
        {/* Subtle Gold Rim Accent on Mortarboard */}
        <path d="M255 71L374 104L255 138L136 104L255 71Z" stroke="#F5C542" strokeOpacity="0.22" strokeWidth="1" />
        {/* Center Button */}
        <circle cx="255" cy="104" r="6" fill="#F5C542" />
        <circle cx="255" cy="104" r="2.5" fill="#B48314" />
        {/* Tassel Cord */}
        <path d="M255 104C295 107 325 113 338 122C344 126 346 142 346 176" stroke="url(#goldTassel)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Tassel Knot & Fringes */}
        <rect x="341" y="173" width="10" height="7" rx="3" fill="#B88414" />
        <path d="M342 180L337 224H355L350 180H342Z" fill="url(#goldTassel)" />
        <path d="M344 185L342 222M346 185V222M348 185L350 222" stroke="#92660A" strokeOpacity="0.45" strokeWidth="1" />
      </g>

      {/* =========================================================
          RIGHT DESK ACCESSORY: SPNW PENCIL HOLDER & PENCILS
          ========================================================= */}
      <g>
        {/* Pencils & Pens */}
        {/* Pencil 1 (Navy) */}
        <g transform="rotate(-11 498 235)">
          <rect x="492" y="168" width="12" height="92" rx="2" fill="#1E3A8A" />
          <polygon points="492,168 498,151 504,168" fill="#F3D9B1" />
          <polygon points="496,157 498,151 500,157" fill="#0B1B3D" />
        </g>
        {/* Pencil 2 (Gold) */}
        <g transform="rotate(4 522 230)">
          <rect x="516" y="158" width="12" height="100" rx="2" fill="#F5C542" />
          <polygon points="516,158 522,140 528,158" fill="#F3D9B1" />
          <polygon points="520,146 522,140 524,146" fill="#0B1B3D" />
        </g>
        {/* Pencil 3 (Slate/Navy) */}
        <g transform="rotate(14 548 236)">
          <rect x="542" y="172" width="11" height="88" rx="2" fill="#334155" />
          <polygon points="542,172 547.5,156 553,172" fill="#F3D9B1" />
          <polygon points="545.5,161 547.5,156 549.5,161" fill="#0B1B3D" />
        </g>

        {/* Ceramic Cup */}
        <path d="M478 248C478 244.686 480.686 242 484 242H564C567.314 242 570 244.686 570 248V346C570 353.732 563.732 360 556 360H492C484.268 360 478 353.732 478 346V248Z" fill="url(#cupBody)" />
        {/* Cup Rim */}
        <ellipse cx="524" cy="242" rx="46" ry="7" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
        {/* Mini Book Emblem */}
        <path d="M510 290C515 287 521 288 524 292C527 288 533 287 538 290V304C533 301 527 302 524 306C521 302 515 301 510 304V290Z" fill="#0B1B3D" />
        <path d="M524 292V306" stroke="#F5C542" strokeWidth="1.5" />
        {/* Cup SPNW Label */}
        <text
          x="524"
          y="328"
          textAnchor="middle"
          fill="#0B1B3D"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="17"
          letterSpacing="1.5"
        >
          SPNW
        </text>
      </g>
    </svg>
  );
}

/**
 * Crisp graduation cap & rolled diploma illustration for the Bottom CTA Banner.
 */
export function CtaGraduationIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Graduation cap and diploma scroll"
      className="w-36 lg:w-44 h-auto shrink-0 select-none"
    >
      <defs>
        <linearGradient id="ctaCapTop" x1="28" y1="16" x2="148" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3566" />
          <stop offset="100%" stopColor="#07122B" />
        </linearGradient>
        <linearGradient id="ctaDiploma" x1="64" y1="68" x2="152" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#E2D9C5" />
        </linearGradient>
      </defs>

      {/* Soft Shadow */}
      <ellipse cx="90" cy="108" rx="68" ry="6" fill="#040B1A" opacity="0.55" />

      {/* Graduation Cap Crown */}
      <path d="M46 48H116V72C116 78 100 83 81 83C62 83 46 78 46 72V48Z" fill="#0F234E" stroke="#244280" strokeWidth="1.2" />

      {/* Mortarboard */}
      <path d="M81 12L152 38L81 64L10 38L81 12Z" fill="url(#ctaCapTop)" stroke="#F5C542" strokeOpacity="0.45" strokeWidth="1.4" />
      <circle cx="81" cy="38" r="4.5" fill="#F5C542" />

      {/* Gold Tassel */}
      <path d="M81 38C105 40 124 44 132 51C135 54 136 65 136 82" stroke="#F5C542" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="132" y="80" width="8" height="5" rx="2" fill="#B88414" />
      <path d="M133 85L130 103H142L139 85H133Z" fill="#F5C542" />

      {/* Rolled Diploma Scroll */}
      <g transform="rotate(-11 112 88)">
        <rect x="64" y="75" width="94" height="22" rx="11" fill="url(#ctaDiploma)" stroke="#CBD5E1" strokeWidth="1" />
        <ellipse cx="69" cy="86" rx="5" ry="10.5" fill="#D4C7AC" stroke="#B6A584" strokeWidth="1" />
        {/* Red & Gold Ribbon */}
        <rect x="106" y="74.5" width="12" height="23" rx="2" fill="#C2410C" />
        <rect x="110" y="74.5" width="4" height="23" fill="#F5C542" />
        <path d="M108 97L102 110L111 105L118 110L114 97" fill="#C2410C" />
      </g>
    </svg>
  );
}
