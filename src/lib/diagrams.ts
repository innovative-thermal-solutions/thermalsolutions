export const LIQUID_COOLING_SVG = `<svg id="loop" class="diagram flowing" viewBox="0 56 760 310" role="img" aria-label="Cooling loop: the pump sends cool fluid into the cold plate, where heat from the device is absorbed through the thermal interface. Warm fluid flows to the heat exchanger, which rejects the heat. Cooled fluid passes the expansion tank and returns to the pump." xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gPlate" gradientUnits="userSpaceOnUse" x1="270" y1="0" x2="450" y2="0"><stop offset="0" stop-color="#00747a"></stop><stop offset="1" stop-color="#e85d38"></stop></linearGradient>
      <linearGradient id="gHx" gradientUnits="userSpaceOnUse" x1="655" y1="0" x2="565" y2="0"><stop offset="0" stop-color="#e85d38"></stop><stop offset="1" stop-color="#00747a"></stop></linearGradient>
      <clipPath id="tankClip"><rect x="230" y="214" width="40" height="56" rx="5"></rect></clipPath>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e85d38"></path></marker>
    </defs>
    <style>
      .t{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:700;fill:#141f22}
      .pipe{fill:none;stroke-width:10;stroke-linejoin:round;stroke-linecap:round}
      .dots{fill:none;stroke:#fff;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:0.1 20;opacity:.9}
      .flowing .dots{animation:flow .6s linear infinite}
      .flowing .heat{animation:pulse 1.8s ease-in-out infinite}
      .flowing .out{animation:rise 1.8s ease-in-out infinite}
      .flowing .lvl{animation:level 3.6s ease-in-out infinite alternate}
      @keyframes flow{to{stroke-dashoffset:-20.1}}
      @keyframes pulse{50%{opacity:.25}}
      @keyframes rise{0%{opacity:.35;transform:translateX(-4px)}50%{opacity:1}100%{opacity:.35;transform:translateX(6px)}}
      @keyframes level{to{transform:translateY(-6px)}}
      @media (prefers-reduced-motion:reduce){.dots,.heat,.out,.lvl{animation:none!important}}
    </style>
    <path d="M120 300 V170 H270 M450 170 H655 V250 M565 300 H150 M250 300 V272" fill="none" stroke="#d8dedf" stroke-width="16" stroke-linejoin="round"></path>
    <path class="pipe" stroke="#00747a" d="M120 270 V170 H270"></path>
    <path class="pipe" stroke="#e85d38" d="M450 170 H655 V250"></path>
    <path class="pipe" stroke="#00747a" d="M565 300 H150"></path>
    <path class="pipe" stroke="#00747a" d="M250 300 V272"></path>
    <rect x="262" y="118" width="196" height="106" rx="10" fill="#e6eef0" stroke="#bcc5c6" stroke-width="1.5"></rect>
    <path class="pipe" stroke="url(#gPlate)" d="M262 170 H290 V138 H315 V204 H340 V138 H365 V204 H390 V138 H415 V204 H430 V170 H458"></path>
    <text class="t" x="360" y="246" text-anchor="middle">COLD PLATE</text>
    <rect x="300" y="72" width="120" height="36" rx="3" fill="#e85d38"></rect>
    <text class="t" x="360" y="95" text-anchor="middle" fill="#fff" style="fill:#fff">HEAT SOURCE</text>
    <rect x="300" y="108" width="120" height="10" fill="#8f9b9e"></rect>
    <rect class="heat" x="300" y="108" width="120" height="10" fill="#e85d38" opacity=".7"></rect>
    <path d="M430 113 H470" stroke="#8f9b9e" stroke-width="1"></path>
    <text class="t" x="474" y="117" style="font-size:10px;fill:#56656a">THERMAL INTERFACE</text>
    <rect x="565" y="250" width="120" height="72" rx="8" fill="#ffffff" stroke="#bcc5c6" stroke-width="2"></rect>
    <path class="pipe" stroke="url(#gHx)" stroke-width="7" d="M655 250 V310 H637 V264 H619 V310 H601 V264 H583 V300 H565"></path>
    <text class="t" x="625" y="344" text-anchor="middle">HEAT EXCHANGER</text>
    <g class="out" stroke="#e85d38" stroke-width="2.5" fill="none" marker-end="url(#arr)">
      <path d="M694 266 q10 -5 20 0 t20 0"></path>
      <path d="M694 286 q10 -5 20 0 t20 0"></path>
      <path d="M694 306 q10 -5 20 0 t20 0"></path>
    </g>
    <text class="t" x="716" y="252" text-anchor="middle" style="font-size:10px;fill:#e85d38">HEAT OUT</text>
    <rect x="244" y="206" width="12" height="8" rx="1.5" fill="#8f9b9e"></rect>
    <g clip-path="url(#tankClip)">
      <rect x="230" y="214" width="40" height="56" fill="#ffffff"></rect>
      <rect class="lvl" x="230" y="240" width="40" height="40" fill="#00747a" opacity=".35"></rect>
    </g>
    <rect x="230" y="214" width="40" height="56" rx="5" fill="none" stroke="#bcc5c6" stroke-width="2"></rect>
    <text class="t" x="220" y="236" text-anchor="end">EXPANSION</text>
    <text class="t" x="220" y="251" text-anchor="end">TANK</text>
    <circle cx="120" cy="300" r="30" fill="#ffffff" stroke="#00747a" stroke-width="3.5"></circle>
    <path d="M120 271 L97 314 H143 Z" fill="none" stroke="#00747a" stroke-width="3" stroke-linejoin="round"></path>
    <text class="t" x="120" y="352" text-anchor="middle">PUMP</text>
    <text class="t" x="150" y="156" style="fill:#00747a">COOLER IN →</text>
    <text class="t" x="476" y="156" style="fill:#e85d38">WARMER OUT →</text>
    <path class="dots" d="M120 270 V170 H262"></path>
    <path class="dots" d="M262 170 H290 V138 H315 V204 H340 V138 H365 V204 H390 V138 H415 V204 H430 V170 H458"></path>
    <path class="dots" d="M458 170 H655 V310 H637 V264 H619 V310 H601 V264 H583 V300 H565"></path>
    <path class="dots" d="M565 300 H150"></path>
  </svg>`;

export const AIR_COOLING_SVG = `<svg id="air" class="diagram flowing" viewBox="0 56 760 280" role="img" aria-label="Air cooling, side view: heat passes from the component through the thermal interface into the heat sink base and up into the fins. A fan pushes cooler air along the channels between the fins; the air picks up heat and leaves warmer on the far side." xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gAir" gradientUnits="userSpaceOnUse" x1="140" y1="0" x2="720" y2="0">
        <stop offset="0" stop-color="#00747a"></stop><stop offset=".19" stop-color="#00747a"></stop><stop offset=".64" stop-color="#e85d38"></stop><stop offset="1" stop-color="#e85d38"></stop>
      </linearGradient>
      <linearGradient id="gFin" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="225">
        <stop offset="0" stop-color="#e3e8e9"></stop><stop offset="1" stop-color="#f5cfc2"></stop>
      </linearGradient>
      <clipPath id="fanClip"><rect x="95" y="103" width="34" height="130" rx="4"></rect></clipPath>
    </defs>
    <style>
      .t{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:700;fill:#141f22}
      .air{fill:none;stroke:url(#gAir);stroke-width:3.5;stroke-linecap:round;stroke-dasharray:12 10}
      .heatup{fill:none;stroke:#e85d38;stroke-width:3;stroke-linecap:round;stroke-dasharray:6 12;opacity:.6}
      .flowing .air{animation:air .7s linear infinite}
      .flowing .heatup{animation:heat 1.2s linear infinite}
      .flowing .blades{animation:spin .3s linear infinite}
      .flowing .tim{animation:pulse 1.8s ease-in-out infinite}
      @keyframes air{to{stroke-dashoffset:-22}}
      @keyframes heat{to{stroke-dashoffset:-18}}
      @keyframes spin{to{transform:translateY(24px)}}
      @keyframes pulse{50%{opacity:.25}}
      @media (prefers-reduced-motion:reduce){.air,.heatup,.blades,.tim{animation:none!important}}
    </style>
    <rect x="266" y="94" width="260" height="115" rx="2" fill="#f1f4f4" stroke="#c9d1d2"></rect>
    <rect x="258" y="102" width="260" height="115" rx="2" fill="#eaeeef" stroke="#c0c9ca"></rect>
    <rect x="250" y="110" width="260" height="115" rx="2" fill="url(#gFin)" stroke="#9da8a9" stroke-width="1.5"></rect>
    <rect x="240" y="225" width="280" height="20" rx="2" fill="#525051"></rect>
    <rect x="300" y="245" width="160" height="8" fill="#8f9b9e"></rect>
    <rect class="tim" x="300" y="245" width="160" height="8" fill="#e85d38" opacity=".7"></rect>
    <rect x="300" y="253" width="160" height="34" rx="3" fill="#e85d38"></rect>
    <text class="t" x="380" y="275" text-anchor="middle" style="fill:#fff">HEAT SOURCE</text>
    <path d="M466 249 H492" stroke="#8f9b9e"></path>
    <text class="t" x="496" y="253" style="font-size:10px;fill:#56656a">THERMAL INTERFACE</text>
    <text class="t" x="528" y="240" style="font-size:10px;fill:#56656a">BASE</text>
    <path class="heatup" d="M335 250 V122"></path>
    <path class="heatup" d="M380 250 V122"></path>
    <path class="heatup" d="M425 250 V122"></path>
    <path class="air" d="M140 126 H720"></path>
    <path class="air" d="M140 150 H720"></path>
    <path class="air" d="M140 174 H720"></path>
    <path class="air" d="M140 198 H720"></path>
    <g fill="#e85d38"><path d="M722 120 l10 6 l-10 6z"></path><path d="M722 144 l10 6 l-10 6z"></path><path d="M722 168 l10 6 l-10 6z"></path><path d="M722 192 l10 6 l-10 6z"></path></g>
    <rect x="92" y="100" width="40" height="136" rx="6" fill="#ffffff" stroke="#00747a" stroke-width="3"></rect>
    <g clip-path="url(#fanClip)">
      <g class="blades" stroke="#8fcad0" stroke-width="5" stroke-linecap="round">
        <path d="M100 70 L124 84"></path><path d="M100 94 L124 108"></path><path d="M100 118 L124 132"></path><path d="M100 142 L124 156"></path><path d="M100 166 L124 180"></path><path d="M100 190 L124 204"></path><path d="M100 214 L124 228"></path><path d="M100 238 L124 252"></path>
      </g>
    </g>
    <rect x="106" y="160" width="12" height="16" rx="2" fill="#00747a"></rect>
    <text class="t" x="112" y="258" text-anchor="middle">FAN</text>
    <text class="t" x="388" y="80" text-anchor="middle">HEAT SINK FINS · SIDE VIEW</text>
    <text class="t" x="146" y="94" style="fill:#00747a">COOLER AIR IN →</text>
    <text class="t" x="560" y="94" style="fill:#e85d38">WARMER AIR OUT →</text>
    <text class="t" x="380" y="318" text-anchor="middle" style="font-size:10px;fill:#5f6667">HEAT FLOWS: COMPONENT → BASE → FINS → AIR</text>
  </svg>`;

export const BUSBAR_SVG = `<svg id="bus" class="diagram flowing" viewBox="0 96 760 250" role="img" aria-label="Laminated bus bar, side section: current leaves the DC source's positive terminal through a terminal tab, flows along the supply conductor to the load, and returns along the return conductor to the negative terminal. The two copper conductors are bonded into one thin stack, separated by a thin dielectric layer and wrapped in insulation that overhangs the copper edges. Opposing currents in the closely stacked layers cancel each other's magnetic fields outside the stack, which keeps inductance low." xmlns="http://www.w3.org/2000/svg">
    <style>
      .t{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;font-weight:700;fill:#141f22}
      .s{font-size:10px;fill:#56656a}
      .tab{fill:none;stroke:#c4683c;stroke-width:12;stroke-linejoin:miter}
      .cur{fill:none;stroke:#fff3e0;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:0.1 16}
      .flowing .cur{animation:cur .6s linear infinite}
      @keyframes cur{to{stroke-dashoffset:-16.1}}
      @media (prefers-reduced-motion:reduce){.cur{animation:none!important}}
    </style>
    <rect x="30" y="120" width="90" height="150" rx="8" fill="#ffffff" stroke="#bcc5c6" stroke-width="2"></rect>
    <text class="t" x="72" y="194" text-anchor="middle">DC</text>
    <text class="t" x="72" y="209" text-anchor="middle">SOURCE</text>
    <text class="t" x="104" y="156" text-anchor="middle" style="font-size:16px;fill:#c4683c">+</text>
    <text class="t" x="104" y="246" text-anchor="middle" style="font-size:16px;fill:#c4683c">−</text>
    <rect x="640" y="120" width="90" height="150" rx="8" fill="#ffffff" stroke="#bcc5c6" stroke-width="2"></rect>
    <text class="t" x="685" y="200" text-anchor="middle">LOAD</text>
    <path class="tab" d="M120 150 H230 V176"></path>
    <path class="tab" d="M530 176 V150 H640"></path>
    <path class="tab" d="M120 240 H230 V208"></path>
    <path class="tab" d="M530 208 V240 H640"></path>
    <g fill="#141f22"><circle cx="134" cy="150" r="3.5"></circle><circle cx="626" cy="150" r="3.5"></circle><circle cx="134" cy="240" r="3.5"></circle><circle cx="626" cy="240" r="3.5"></circle></g>
    <rect x="200" y="168" width="360" height="48" rx="3" fill="#e9e0c7" stroke="#b8ae91"></rect>
    <rect x="210" y="174" width="340" height="16" fill="#c4683c"></rect>
    <rect x="210" y="194" width="340" height="16" fill="#c4683c"></rect>
    <rect x="224" y="168" width="12" height="8" fill="#c4683c"></rect>
    <rect x="524" y="168" width="12" height="8" fill="#c4683c"></rect>
    <rect x="224" y="208" width="12" height="8" fill="#c4683c"></rect>
    <rect x="524" y="208" width="12" height="8" fill="#c4683c"></rect>
    <path class="cur" d="M120 150 H230 V182 H530 V150 H640"></path>
    <path class="cur" d="M640 240 H530 V202 H230 V240 H120"></path>
    <text class="t" x="380" y="130" text-anchor="middle" style="fill:#c4683c">SUPPLY CONDUCTOR (+) →</text>
    <text class="t s" x="380" y="160" text-anchor="middle">INSULATION · OVERHANGS COPPER EDGES</text>
    <path d="M490 162 V168" stroke="#8f9b9e"></path>
    <path d="M500 192 V226" stroke="#8f9b9e"></path>
    <text class="t s" x="494" y="236" text-anchor="end">THIN DIELECTRIC LAYER</text>
    <text class="t" x="380" y="262" text-anchor="middle" style="fill:#c4683c">← RETURN CONDUCTOR (−)</text>
    <text class="t s" x="380" y="300" text-anchor="middle" style="fill:#00747a">OPPOSING CURRENTS IN TIGHTLY STACKED LAYERS</text>
    <text class="t s" x="380" y="315" text-anchor="middle" style="fill:#00747a">MAGNETIC FIELDS CANCEL OUTSIDE THE STACK → LOW INDUCTANCE</text>
  </svg>`;
