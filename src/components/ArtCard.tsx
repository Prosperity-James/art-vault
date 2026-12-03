import { ArrowUpRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { catalogueNo, categoryLabel, thumbSrc } from '../data/artworks'
import type { Artwork } from '../data/artworks'
import { ArtImage } from './ArtImage'
import { CollectButton } from './CollectButton'

// Irregular silhouettes: each card rounds a different corner hard.
const silhouettes = [
  'rounded-tl-[clamp(1.75rem,4vw,3.5rem)] rounded-br-lg rounded-tr-lg rounded-bl-lg',
  'rounded-br-[clamp(1.75rem,4vw,3.5rem)] rounded-tl-lg rounded-tr-lg rounded-bl-lg',
  'rounded-tr-[clamp(1.75rem,4vw,3.5rem)] rounded-bl-[clamp(1rem,2vw,2rem)] rounded-tl-lg rounded-br-lg',
  'rounded-bl-[clamp(1.75rem,4vw,3.5rem)] rounded-tr-lg rounded-tl-lg rounded-br-lg',
]
const blocks = ['bg-orange', 'bg-red', 'bg-ink', 'bg-sand']

/**
 * Gallery tile. The whole tile is a link to the fullscreen viewer; the heart is a
 * separate control layered above it.
 */
export function ArtCard({
  artwork,
  variant = 0,
  eager = false,
  tone = 'light',
}: {
  artwork: Artwork
  variant?: number
  eager?: boolean
  tone?: 'light' | 'dark'
}) {
  const shape = silhouettes[variant % silhouettes.length]
  const block = blocks[variant % blocks.length]
  const dark = tone === 'dark'
  const [failed, setFailed] = useState(false)
  const onStatus = useCallback((s: string) => setFailed(s === 'error'), [])
  return (
    <article className="group relative">
      <div className="relative" style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}>
        {/* colour block that slides out from behind the image on hover */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${shape} ${block} transition-transform duration-500 ease-out-quint group-focus-within:translate-x-2.5 group-focus-within:translate-y-2.5 group-hover:translate-x-2.5 group-hover:translate-y-2.5`}
        />
        <div
          className={`absolute inset-0 overflow-hidden ring-1 ring-ink/15 ${failed ? 'z-20' : ''} ${shape} transition-transform duration-500 ease-out-quint group-focus-within:-translate-x-1 group-focus-within:-translate-y-1 group-hover:-translate-x-1 group-hover:-translate-y-1`}
        >
          <ArtImage
            src={thumbSrc(artwork)}
            alt={`${artwork.title} — ${categoryLabel(artwork.category)}, digital artwork by Phantom`}
            eager={eager}
            onStatus={onStatus}
            imgClassName="transition-transform duration-700 ease-out-quint group-hover:scale-[1.07] group-focus-within:scale-[1.07]"
          />
          <span
            aria-hidden="true"
            className="folio pointer-events-none absolute bottom-3 left-3 inline-flex -translate-y-1 -rotate-3 items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-ink opacity-0 transition-all duration-400 ease-out-quint group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
          >
            View <ArrowUpRight className="size-3.5" />
          </span>
        </div>
        <CollectButton
          id={artwork.id}
          title={artwork.title}
          className="absolute top-2.5 right-2.5 z-20 size-10! shadow-[3px_3px_0_0_var(--color-ink)]"
        />
      </div>

      <div className="mt-3 flex items-start gap-3 pr-1">
        <span className={`folio pt-1 ${dark ? 'text-orange-bright' : 'text-orange-deep'}`}>{catalogueNo(artwork)}</span>
        <div className="min-w-0">
          <h3 className="font-display text-[1.05rem] leading-tight font-black tracking-tight sm:text-xl">
            <a
              href={`#/work/${artwork.id}`}
              className="outline-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-orange"
            >
              {artwork.title}
            </a>
          </h3>
          <p className={`mt-1 text-sm ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>
            {categoryLabel(artwork.category)} · {artwork.date ?? artwork.medium}
          </p>
        </div>
      </div>
    </article>
  )
}
