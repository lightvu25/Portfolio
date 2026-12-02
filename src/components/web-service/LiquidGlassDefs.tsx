/**
 * Hidden optical refraction SVG filter definition used by `.lg-refract` in
 * Chromium browsers to bend background colors & the 3D glass orb subtly
 * behind liquid-glass controls (progressive enhancement).
 */
export function LiquidGlassDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id="ws-liquid-refract"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.022"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feGaussianBlur
            in="noise"
            stdDeviation={1.8}
            result="smoothNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothNoise"
            scale={5}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
