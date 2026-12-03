import { Heart } from 'lucide-react'
import { useCollected } from '../hooks/useCollected'

export type ViewName = 'home' | 'gallery' | 'artist' | 'missing'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-[0.7rem] bg-ink">
        <span className="absolute size-[1.15rem] rotate-[14deg] rounded-[3px] bg-orange transition-transform duration-500 ease-out-quint group-hover:rotate-[104deg]" />
        <span className="absolute size-2 rounded-full bg-cream" />
      </span>
      <span className="font-display text-[1.3rem] leading-none font-black tracking-tight whitespace-nowrap">
        Art <span className="italic">Vault</span>
      </span>
    </span>
  )
}

export function Header({ view, collectedOnly }: { view: ViewName; collectedOnly: boolean }) {
  const { count } = useCollected()
  const galleryCurrent = view === 'gallery' && !collectedOnly
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream">
      <div className="mx-auto flex h-16 max-w-[96rem] items-center justify-between gap-3 px-4 sm:px-8 lg:h-[4.5rem] lg:px-12">
        <a href="#/" className="group rounded-lg" aria-label="Art Vault — home" aria-current={view === 'home' ? 'page' : undefined}>
          <Logo />
        </a>

        <nav aria-label="Main" className="flex items-center gap-3 sm:gap-8">
          <ul className="flex items-center gap-3 text-[0.95rem] font-semibold sm:gap-8">
            <li className="hidden sm:block">
              <a href="#/" className="draw" aria-current={view === 'home' ? 'page' : undefined}>
                Index
              </a>
            </li>
            <li>
              <a href="#/gallery" className="draw" aria-current={galleryCurrent ? 'page' : undefined}>
                Gallery
              </a>
            </li>
            <li>
              <a href="#/artist" className="draw" aria-current={view === 'artist' ? 'page' : undefined}>
                Artist
              </a>
            </li>
          </ul>
          <a
            href="#/gallery?fav=1"
            aria-current={view === 'gallery' && collectedOnly ? 'page' : undefined}
            aria-label={`Collected works: ${count}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-ink px-3 text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream aria-[current=page]:bg-ink aria-[current=page]:text-cream sm:px-4"
          >
            <Heart aria-hidden="true" className={`size-4 ${count ? 'fill-red text-red' : ''}`} />
            <span className="hidden md:inline">Collected</span>
            <span className="font-mono tabular-nums">{count}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
