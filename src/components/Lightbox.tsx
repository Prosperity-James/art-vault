import { ArrowLeft, ArrowRight, Check, Heart, Link2, LoaderCircle, Maximize2, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { artworks, catalogueNo, categoryLabel, formatLabel, fullSrc, thumbSrc } from '../data/artworks'
import type { Artwork } from '../data/artworks'
import { useCollected } from '../hooks/useCollected'
import { useDialog } from '../hooks/useDialog'
import { navigate } from '../hooks/useHashRoute'
import { ArtImage } from './ArtImage'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Fullscreen artwork viewer. Rendered when the route is `#/work/<id>`.
 * `sequence` is the list being browsed (the current gallery filter), so
 * previous / next follow what the visitor was looking at.
 */
export function Lightbox({
  artwork,
  sequence,
  onClose,
}: {
  artwork: Artwork
  sequence: Artwork[]
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  useDialog(ref, true)

  const list = sequence.some((a) => a.id === artwork.id) ? sequence : artworks
  const index = list.findIndex((a) => a.id === artwork.id)
  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  const single = list.length < 2

  const [dir, setDir] = useState(0)
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const { ids, toggle } = useCollected()
  const collected = ids.has(artwork.id)

  const go = useCallback(
    (d: 1 | -1) => {
      if (single) return
      setDir(d)
      navigate(`/work/${(d === 1 ? next : prev).id}`, true)
    },
    [next, prev, single],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        go(-1)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose])

  // Warm the neighbours so stepping through feels instant.
  useEffect(() => {
    if (single) return
    for (const a of [next, prev]) {
      const img = new Image()
      img.src = fullSrc(a)
    }
  }, [next, prev, single])

  // Keep the active thumbnail in view inside the filmstrip.
  useEffect(() => {
    const strip = stripRef.current
    const active = strip?.querySelector<HTMLElement>('[aria-current="true"]')
    if (strip && active) {
      strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2 })
    }
  }, [artwork.id])

  useEffect(() => {
    if (copied === 'idle') return
    const t = window.setTimeout(() => setCopied('idle'), 2200)
    return () => window.clearTimeout(t)
  }, [copied])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
  }

  const label = `${artwork.title} — ${categoryLabel(artwork.category)}, digital artwork by Phantom`

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      tabIndex={-1}
      className="on-dark fixed inset-0 z-50 flex flex-col bg-coal text-cream outline-none lg:flex-row"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── Stage ───────────────────────────────────────────── */}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-7 sm:pt-6">
          <p className="folio text-cream/75" aria-live="polite">
            <span className="text-orange-bright">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-2 text-cream/40">/</span>
            {String(list.length).padStart(2, '0')}
            <span className="sr-only"> in this selection</span>
          </p>
          <p className="folio hidden text-cream/50 md:block">← → to browse · Esc to close</p>
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            className="folio inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/40 pr-4 pl-3 text-cream transition-colors hover:bg-cream hover:text-ink lg:hidden"
          >
            <X aria-hidden="true" className="size-4" /> Close
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          {/* rotated accent behind the image */}
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[min(62vh,78vw)] -translate-x-1/2 -translate-y-1/2 rotate-[14deg] rounded-[3rem] bg-orange/20" />

          <motion.div
            key={artwork.id}
            className="absolute inset-0 touch-pan-y px-4 py-4 sm:px-20 sm:py-6"
            initial={{ opacity: 0, x: dir * 48, scale: dir === 0 ? 0.96 : 1 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, ease }}
            drag={single ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1)
              else if (info.offset.x > 70) go(-1)
            }}
          >
            <div className="relative h-full w-full">
              {/* thumbnail shows instantly, the full image fades in on top */}
              {status !== 'loaded' && (
                <img
                  src={thumbSrc(artwork)}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-contain opacity-60"
                />
              )}
              <ArtImage
                src={fullSrc(artwork)}
                alt={label}
                fit="contain"
                eager
                tone="dark"
                onStatus={setStatus}
                bare
              />
              {status === 'loading' && (
                <p className="folio absolute bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-coal/90 px-3 py-2 text-cream" role="status">
                  <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Loading full image
                </p>
              )}
            </div>
          </motion.div>

          {!single && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={`Previous artwork: ${prev.title}`}
                className="absolute top-1/2 left-2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 hover:-translate-x-1 hover:bg-orange-bright sm:left-5 sm:size-14"
              >
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={`Next artwork: ${next.title}`}
                className="absolute top-1/2 right-2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 hover:translate-x-1 hover:bg-orange-bright sm:right-5 sm:size-14"
              >
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </>
          )}
        </div>

        {/* filmstrip */}
        {!single && (
          <div
            ref={stripRef}
            className="relative hidden gap-2 overflow-x-auto px-7 pt-1 pb-5 [scrollbar-width:thin] md:flex"
            aria-label="Artworks in this selection"
            role="group"
          >
            {list.map((a, i) => {
              const active = a.id === artwork.id
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-label={`Show ${a.title}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => {
                    setDir(i > index ? 1 : -1)
                    navigate(`/work/${a.id}`, true)
                  }}
                  className={`h-14 w-11 shrink-0 overflow-hidden rounded-md transition-all duration-300 ${
                    active
                      ? '-translate-y-1 opacity-100 ring-2 ring-orange-bright ring-offset-2 ring-offset-coal'
                      : 'opacity-45 hover:opacity-100'
                  }`}
                >
                  <img src={thumbSrc(a)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* ── Caption panel ───────────────────────────────────── */}
      <aside className="relative shrink-0 rounded-t-[2rem] bg-cream text-ink lg:flex lg:w-[23.5rem] lg:flex-col lg:rounded-none lg:rounded-l-[3rem]">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 lg:pt-7">
          <p className="folio text-orange-deep">Cat. No. {catalogueNo(artwork)}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            data-autofocus
            className="hidden size-12 place-items-center rounded-full bg-ink text-cream transition-transform duration-300 hover:rotate-90 hover:bg-orange-deep lg:grid"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <motion.div
          key={artwork.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease }}
          className="px-5 pt-2 pb-4 sm:px-8 lg:flex-1 lg:overflow-y-auto lg:pt-8"
        >
          <h2 id="lightbox-title" className="display text-[clamp(1.6rem,6vw,2.75rem)] leading-[0.95]! text-balance lg:text-[2.75rem]">
            {artwork.title}
          </h2>

          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t-2 border-ink pt-4 text-sm sm:grid-cols-4 lg:mt-7 lg:grid-cols-2 lg:gap-y-5 lg:pt-6">
            <div>
              <dt className="folio text-ink-soft">Category</dt>
              <dd className="mt-1 font-semibold">
                <a href={`#/gallery?cat=${artwork.category}`} className="draw">
                  {categoryLabel(artwork.category)}
                </a>
              </dd>
            </div>
            <div>
              <dt className="folio text-ink-soft">Medium</dt>
              <dd className="mt-1 font-semibold">{artwork.medium}</dd>
            </div>
            {artwork.date && (
              <div>
                <dt className="folio text-ink-soft">Date</dt>
                <dd className="mt-1 font-semibold">{artwork.date}</dd>
              </div>
            )}
            <div>
              <dt className="folio text-ink-soft">Image size</dt>
              <dd className="mt-1 font-semibold">
                {artwork.width} × {artwork.height} px
              </dd>
            </div>
            <div>
              <dt className="folio text-ink-soft">Format</dt>
              <dd className="mt-1 font-semibold">{formatLabel(artwork)}</dd>
            </div>
          </dl>
          {artwork.description && (
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-soft lg:mt-6 lg:text-[0.95rem]">{artwork.description}</p>
          )}
        </motion.div>

        <div className="flex flex-wrap items-center gap-2.5 px-5 pb-5 sm:px-8 lg:flex-col lg:items-stretch lg:pb-8">
          <button
            type="button"
            aria-pressed={collected}
            onClick={() => toggle(artwork.id)}
            className={`btn flex-1 ${collected ? 'bg-red text-cream hover:bg-red-deep' : 'btn-ink'}`}
          >
            <Heart aria-hidden="true" className="size-4.5" fill={collected ? 'currentColor' : 'none'} />
            {collected ? 'Collected' : 'Collect this piece'}
          </button>
          <div className="flex gap-2.5 lg:grid lg:grid-cols-2">
            <a
              href={fullSrc(artwork)}
              target="_blank"
              rel="noreferrer"
              aria-label="Open full image in a new tab"
              className="btn btn-line px-4 lg:px-3"
            >
              <Maximize2 aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">Full image</span>
            </a>
            <button type="button" onClick={copyLink} aria-label="Copy link to this artwork" className="btn btn-line px-4 lg:px-3">
              {copied === 'ok' ? <Check aria-hidden="true" className="size-4" /> : <Link2 aria-hidden="true" className="size-4" />}
              <span className="hidden sm:inline">
                {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy link'}
              </span>
            </button>
          </div>
          <span className="sr-only" role="status">
            {copied === 'ok' ? 'Link copied to clipboard' : copied === 'fail' ? 'Could not copy the link' : ''}
          </span>
        </div>
      </aside>
    </motion.div>
  )
}
