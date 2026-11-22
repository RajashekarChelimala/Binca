svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 360" width="100%" height="100%">
  <defs>
    <!-- Navy Disc Gradient -->
    <linearGradient id="bincaNavyGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#04184a"/>
      <stop offset="40%" stop-color="#0a2864"/>
      <stop offset="100%" stop-color="#4d6f9f"/>
    </linearGradient>

    <!-- Green Strip Gradient -->
    <linearGradient id="bincaGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0e683d"/>
      <stop offset="100%" stop-color="#14834e"/>
    </linearGradient>

    <!-- Orange Terracotta Sector Gradient -->
    <linearGradient id="bincaOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cc4a26"/>
      <stop offset="100%" stop-color="#ad3918"/>
    </linearGradient>

    <!-- Silver highlight rim -->
    <linearGradient id="bincaSilverRim" x1="0%" y1="100%" x2="50%" y2="50%">
      <stop offset="0%" stop-color="#e8ecf2"/>
      <stop offset="50%" stop-color="#9bb0c9"/>
      <stop offset="100%" stop-color="#0a2864" stop-opacity="0"/>
    </linearGradient>

    <!-- Circle Clip for Emblem -->
    <clipPath id="emblemCircleClip">
      <circle cx="160" cy="150" r="130"/>
    </clipPath>
  </defs>

  <!-- 1. CIRCULAR EMBLEM -->
  <g clip-path="url(#emblemCircleClip)">
    <!-- Base / Navy Segment -->
    <circle cx="160" cy="150" r="130" fill="url(#bincaNavyGrad)"/>

    <!-- Green Slanted Slice -->
    <!-- Slant angle ~13 degrees: x1=192, y1=0; x2=130, y2=300; width=44 -->
    <polygon points="192,0 236,0 174,300 130,300" fill="url(#bincaGreenGrad)"/>

    <!-- Orange / Terracotta Right Sector -->
    <polygon points="244,0 320,0 320,300 182,300" fill="url(#bincaOrangeGrad)"/>

    <!-- White Separator Lines -->
    <line x1="192" y1="0" x2="130" y2="300" stroke="#ffffff" stroke-width="6"/>
    <line x1="240" y1="0" x2="178" y2="300" stroke="#ffffff" stroke-width="6"/>

    <!-- Subtle Silver Bevel on lower-left curve -->
    <circle cx="160" cy="150" r="128" fill="none" stroke="url(#bincaSilverRim)" stroke-width="4"/>
  </g>

  <!-- 2. "BINCA" TYPOGRAPHY (Navy with 3D Bevel) -->
  <g transform="translate(142, 260) skewX(-13)">
    <!-- White backing outline to give clean separation over circle -->
    <text x="0" y="0" font-family="'Impact', 'Arial Black', 'Helvetica Neue', sans-serif" font-size="88" font-weight="900" fill="none" stroke="#ffffff" stroke-width="8" stroke-linejoin="round">BINCA</text>
    <!-- Shadow for 3D depth -->
    <text x="2" y="3" font-family="'Impact', 'Arial Black', 'Helvetica Neue', sans-serif" font-size="88" font-weight="900" fill="#020d29">BINCA</text>
    <!-- Navy Face -->
    <text x="0" y="0" font-family="'Impact', 'Arial Black', 'Helvetica Neue', sans-serif" font-size="88" font-weight="900" fill="#041a54">BINCA</text>
  </g>

  <!-- 3. "ENJOY OUR SERVICE" TAGLINE -->
  <g transform="translate(132, 316) skewX(-13)">
    <!-- Shadow -->
    <text x="1.5" y="2" font-family="'Impact', 'Arial Black', 'Helvetica Neue', sans-serif" font-size="36" font-weight="900" fill="#521706" letter-spacing="1">ENJOY OUR SERVICE</text>
    <!-- Terracotta Orange Face -->
    <text x="0" y="0" font-family="'Impact', 'Arial Black', 'Helvetica Neue', sans-serif" font-size="36" font-weight="900" fill="#c74925" letter-spacing="1">ENJOY OUR SERVICE</text>
  </g>
</svg>
'''

with open(r"C:\Users\cgg\Desktop\Projects\Binca\public\images\brand\binca-logo.svg", "w", encoding="utf-8") as f:
    f.write(svg_content.strip())

print("Saved binca-logo.svg successfully!")
