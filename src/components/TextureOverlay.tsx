/**
 * Full-screen SVG noise grain overlay.
 * Fixed 100vw/100vh, pointer-events: none, mix-blend-mode: multiply at 0.08 opacity.
 * Uses feTurbulence with fractalNoise for the raw brutalist texture.
 */
export function TextureOverlay() {
  return (
    <div className="texture-overlay-base" style={{ zIndex: 50 }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
