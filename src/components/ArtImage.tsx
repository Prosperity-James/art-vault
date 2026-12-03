import { ImageOff, RotateCw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Status = 'loading' | 'loaded' | 'error'

/**
 * Image with a reserved box, a loading placeholder and an error state with retry.
 * The wrapper fills its parent; give the parent an aspect ratio or a fixed size.
 */
export function ArtImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fit = 'cover',
  eager = false,
  tone = 'light',
  bare = false,
  onStatus,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  fit?: 'cover' | 'contain'
  eager?: boolean
  tone?: 'light' | 'dark'
  /** No background or loading pattern (the caller draws its own). */
  bare?: boolean
  onStatus?: (s: Status) => void
}) {
  const [status, setStatus] = useState<Status>('loading')
  const [attempt, setAttempt] = useState(0)
  const [lastSrc, setLastSrc] = useState(src)
  const ref = useRef<HTMLImageElement>(null)

  if (src !== lastSrc) {
    setLastSrc(src)
    setStatus('loading')
    setAttempt(0)
  }

  // Images served from cache can be complete before React attaches onLoad.
  useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth > 0) setStatus('loaded')
  }, [src, attempt])

  useEffect(() => {
    onStatus?.(status)
  }, [status, onStatus])

  const dark = tone === 'dark'

  return (
    <div className={`relative h-full w-full overflow-hidden ${bare ? '' : dark ? 'bg-white/5' : 'bg-paper'} ${className}`}>
      {status === 'loading' && !bare && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-sheen ${dark ? 'text-cream/15' : 'text-ink/10'} stripes`}
        />
      )}
      {status === 'error' ? (
        <div
          role="group"
          aria-label={`${alt} — image failed to load`}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 p-3 text-center ${dark ? 'text-cream' : 'text-ink'}`}
        >
          <ImageOff aria-hidden="true" className="size-6 opacity-70" />
          <p className="text-sm font-medium">Image didn’t load</p>
          <button
            type="button"
            onClick={() => {
              setStatus('loading')
              setAttempt((n) => n + 1)
            }}
            className={`folio inline-flex min-h-9 items-center gap-2 rounded-full border px-3 ${dark ? 'border-cream/50 hover:bg-cream hover:text-ink' : 'border-ink/50 hover:bg-ink hover:text-cream'} transition-colors`}
          >
            <RotateCw aria-hidden="true" className="size-3.5" /> Retry
          </button>
        </div>
      ) : (
        <img
          key={attempt}
          ref={ref}
          src={attempt ? `${src}?retry=${attempt}` : src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full transition-opacity duration-500 ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${status === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
