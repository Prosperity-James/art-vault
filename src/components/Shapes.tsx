import type { CSSProperties } from 'react'

/**
 * Organic cut-out silhouettes, defined once and referenced with
 * `style={clip('pebble')}`. Paths use objectBoundingBox units so they stretch
 * with whatever element they clip.
 */
const paths = {
  // tall, slightly lopsided cut-paper shape
  slab: 'M0.52,0.01 C0.74,-0.01 0.95,0.08 0.98,0.28 C1.02,0.48 0.93,0.6 0.95,0.77 C0.97,0.93 0.8,1 0.6,0.99 C0.4,0.98 0.2,1.01 0.09,0.89 C-0.02,0.76 0.05,0.6 0.03,0.44 C0.01,0.26 0.02,0.11 0.18,0.05 C0.3,0 0.4,0.02 0.52,0.01 Z',
  // rounded pebble
  pebble:
    'M0.46,0.02 C0.72,-0.03 0.99,0.14 0.99,0.45 C0.99,0.74 0.85,0.98 0.55,0.99 C0.25,1 0.01,0.84 0.01,0.55 C0.01,0.28 0.18,0.07 0.46,0.02 Z',
  // card with a round bite taken out of one corner
  bite: 'M0,0.07 C0,0.03 0.03,0 0.07,0 L0.93,0 C0.97,0 1,0.03 1,0.07 L1,0.68 C0.83,0.68 0.7,0.82 0.7,1 L0.07,1 C0.03,1 0,0.97 0,0.93 Z',
  // leaning bean
  bean: 'M0.3,0.03 C0.5,-0.03 0.62,0.1 0.78,0.14 C0.95,0.19 1.02,0.36 0.98,0.55 C0.93,0.78 0.8,0.97 0.56,0.99 C0.33,1.01 0.1,0.93 0.03,0.72 C-0.03,0.53 0.04,0.4 0.07,0.26 C0.1,0.13 0.17,0.06 0.3,0.03 Z',
} as const

export type ShapeName = keyof typeof paths

export const clip = (name: ShapeName): CSSProperties => ({ clipPath: `url(#shape-${name})` })

export function ShapeDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true" focusable="false">
      <defs>
        {(Object.keys(paths) as ShapeName[]).map((name) => (
          <clipPath key={name} id={`shape-${name}`} clipPathUnits="objectBoundingBox">
            <path d={paths[name]} />
          </clipPath>
        ))}
      </defs>
    </svg>
  )
}

/** A flat organic blob used as a colour field behind images. */
export function Blob({ shape, className = '' }: { shape: ShapeName; className?: string }) {
  return <div aria-hidden="true" className={className} style={clip(shape)} />
}

const curves = {
  // one long lazy wave
  wave: 'M0,120 L0,58 C180,8 390,0 640,40 C900,82 1130,104 1440,30 L1440,120 Z',
  // a single hill leaning right
  hill: 'M0,120 L0,96 C320,96 520,6 900,6 C1180,6 1320,58 1440,84 L1440,120 Z',
  // scooped valley
  scoop: 'M0,120 L0,10 C260,96 520,112 760,104 C1040,96 1260,58 1440,0 L1440,120 Z',
} as const

/**
 * Curved section edge. Sits at the bottom of a section and is filled with the
 * colour of the section that follows (pass it through `className`, e.g. `text-ink`).
 */
export function Curve({
  variant = 'wave',
  className = '',
  flip = false,
}: {
  variant?: keyof typeof curves
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[clamp(3rem,8vw,7.5rem)] w-full ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path d={curves[variant]} fill="currentColor" />
    </svg>
  )
}

/** Text set on a circle, slowly rotating. Decorative. */
export function RingText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <path id="ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <g className="origin-center animate-spin-slow" style={{ transformBox: 'fill-box' }}>
        <text
          fill="currentColor"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 15.5, letterSpacing: '0.2em', fontWeight: 500 }}
        >
          <textPath href="#ring-path" textLength="484">
            {text}
          </textPath>
        </text>
      </g>
    </svg>
  )
}
