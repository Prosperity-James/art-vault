import { ChevronDown, Heart, Search, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useMemo } from 'react'
import { ArtCard } from '../components/ArtCard'
import { Enter } from '../components/Reveal'
import { Blob } from '../components/Shapes'
import { artworks, categories, categoryLabel, countIn } from '../data/artworks'
import type { Artwork } from '../data/artworks'
import { galleryPath, sortOptions } from '../data/query'
import type { GalleryParams, SortKey } from '../data/query'
import { useCollected } from '../hooks/useCollected'
import { navigate } from '../hooks/useHashRoute'
import { useMediaQuery } from '../hooks/useMediaQuery'

const CAPTION = 0.34 // rough caption height as a fraction of column width

/** Deal the works into columns, always adding to the shortest one (keeps reading order). */
function toColumns(list: Artwork[], count: number) {
  const cols: { items: { art: Artwork; index: number }[]; h: number }[] = Array.from({ length: count }, () => ({
    items: [],
    h: 0,
  }))
  list.forEach((art, index) => {
    const target = cols.reduce((best, c) => (c.h < best.h ? c : best), cols[0])
    target.items.push({ art, index })
    target.h += art.height / art.width + CAPTION
  })
  return cols
}

const offsets: Record<number, string[]> = {
  2: ['mt-0', 'mt-10'],
  3: ['mt-0', 'mt-16', 'mt-6'],
  4: ['mt-0', 'mt-20', 'mt-6', 'mt-28'],
}

export function Gallery({ params, list }: { params: GalleryParams; list: Artwork[] }) {
  const { count: collectedCount } = useCollected()
  const isXl = useMediaQuery('(min-width: 1280px)')
  const isMd = useMediaQuery('(min-width: 768px)')
  const colCount = isXl ? 4 : isMd ? 3 : 2
  const columns = useMemo(() => toColumns(list, colCount), [list, colCount])

  const set = (patch: Partial<GalleryParams>, replace = true) => navigate(galleryPath({ ...params, ...patch }), replace)
  const filtered = params.cat !== 'all' || params.q !== '' || params.fav
  const signature = `${params.cat}|${params.sort}|${params.fav}|${colCount}`

  const heading = params.fav ? 'Collected' : params.cat === 'all' ? 'The Gallery' : categoryLabel(params.cat)
  const kicker = params.fav
    ? 'Your shortlist — saved on this device'
    : params.cat === 'all'
      ? 'Everything in the vault'
      : 'Filed under'

  return (
    <div className="relative overflow-x-clip">
      <div aria-hidden="true" className="paper-grain absolute inset-x-0 top-0 h-[34rem]" />
      <div aria-hidden="true" className="absolute top-10 right-[-5rem] hidden size-72 rotate-[-12deg] lg:block">
        <Blob shape="bean" className="h-full w-full bg-orange" />
      </div>
      <div aria-hidden="true" className="stripes absolute top-56 right-44 hidden size-24 rotate-12 text-ink lg:block" />

      <div className="relative mx-auto max-w-[96rem] px-4 pt-8 pb-16 sm:px-8 lg:px-12 lg:pt-9 lg:pb-24">
        {/* ── Title ── */}
        <Enter key={heading}>
          <p className="folio flex items-center gap-3 text-ink-soft">
            <span className="inline-block size-2.5 rotate-12 bg-orange" aria-hidden="true" />
            {kicker}
          </p>
          <h1 className="display mt-3 flex flex-wrap items-start gap-x-4 text-[clamp(3.2rem,12.5vw,8.75rem)]">
            <span className="text-balance">{heading}</span>
            <span className="display-i mt-[0.1em] text-[0.38em] leading-none text-orange-deep" aria-hidden="true">
              ({String(list.length).padStart(2, '0')})
            </span>
          </h1>
        </Enter>

        {/* ── Controls ── */}
        <Enter delay={0.12} className="mt-6 lg:mt-7">
          <div role="search" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center lg:max-w-[62rem]">
            <div className="relative">
              <label htmlFor="gallery-search" className="sr-only">
                Search works by title, category or medium
              </label>
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft" />
              <input
                id="gallery-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                spellCheck={false}
                placeholder="Search title, category, medium…"
                value={params.q}
                onChange={(e) => set({ q: e.target.value })}
                className="h-13 w-full rounded-full border-2 border-ink bg-cream pr-12 pl-12 text-base font-medium placeholder:text-ink-soft/80 focus-visible:outline-offset-2 [&::-webkit-search-cancel-button]:hidden"
              />
              {params.q && (
                <button
                  type="button"
                  onClick={() => {
                    set({ q: '' })
                    document.getElementById('gallery-search')?.focus()
                  }}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-cream transition-colors hover:bg-orange-deep"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <div className="relative flex-1 md:flex-none">
                <label htmlFor="gallery-sort" className="sr-only">
                  Sort works
                </label>
                <select
                  id="gallery-sort"
                  value={params.sort}
                  onChange={(e) => set({ sort: e.target.value as SortKey })}
                  className="h-13 w-full appearance-none rounded-full border-2 border-ink bg-cream pr-10 pl-4 text-sm font-semibold sm:pr-11 sm:pl-5 sm:text-[0.95rem]"
                >
                  {sortOptions.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2" />
              </div>

              <button
                type="button"
                aria-pressed={params.fav}
                onClick={() => set({ fav: !params.fav })}
                className={`inline-flex h-13 shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-colors duration-300 sm:px-5 sm:text-[0.95rem] ${
                  params.fav ? 'border-red bg-red text-cream' : 'border-ink bg-cream hover:bg-ink hover:text-cream'
                }`}
              >
                <Heart aria-hidden="true" className="size-4.5" fill={params.fav ? 'currentColor' : 'none'} />
                Collected
                <span className="font-mono tabular-nums">{collectedCount}</span>
              </button>
            </div>
          </div>

          <nav aria-label="Categories" className="-mx-4 mt-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
            <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {[{ slug: 'all' as const, label: 'All', n: artworks.length }, ...categories.map((c) => ({ ...c, n: countIn(c.slug) }))].map(
                (c) => {
                  const active = params.cat === c.slug
                  return (
                    <li key={c.slug}>
                      <a
                        href={`#${galleryPath({ ...params, cat: c.slug })}`}
                        aria-current={active ? 'true' : undefined}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-[0.95rem] font-semibold whitespace-nowrap transition-colors duration-300 ${
                          active
                            ? 'border-orange-deep bg-orange-deep text-cream'
                            : 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream'
                        }`}
                      >
                        {c.label}
                        <span className={`font-mono text-xs tabular-nums ${active ? 'text-cream' : 'opacity-70'}`}>{c.n}</span>
                      </a>
                    </li>
                  )
                },
              )}
            </ul>
          </nav>

          <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2 border-t-2 border-ink pt-3">
            <p className="folio text-ink-soft" role="status" aria-live="polite">
              Showing {list.length} of {artworks.length} {artworks.length === 1 ? 'work' : 'works'}
              {params.q ? ` for “${params.q}”` : ''}
            </p>
            {filtered && (
              <button type="button" onClick={() => navigate(galleryPath({ sort: params.sort }))} className="folio draw inline-flex items-center gap-1.5 text-orange-deep">
                <X aria-hidden="true" className="size-3.5" /> Clear filters
              </button>
            )}
          </div>
        </Enter>

        {/* ── Works ── */}
        {list.length > 0 ? (
          <div key={signature} className="mt-8 flex items-start gap-x-4 sm:gap-x-7 lg:mt-8 lg:gap-x-9">
            <h2 className="sr-only">Works</h2>
            {columns.map((col, ci) => (
              <div key={ci} className={`flex min-w-0 flex-1 flex-col gap-y-9 lg:gap-y-14 ${offsets[colCount][ci]}`}>
                {col.items.map(({ art, index }) => (
                  <motion.div
                    key={art.id}
                    initial={{ opacity: 0, y: 34, rotate: index % 2 ? 1.2 : -1.2 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 + Math.min(index, 14) * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ArtCard artwork={art} variant={index + ci} eager={index < 8} />
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState params={params} />
        )}
      </div>
    </div>
  )
}

function EmptyState({ params }: { params: GalleryParams }) {
  const noCollection = params.fav && !params.q && params.cat === 'all'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mt-12 grid items-center gap-8 pb-10 md:grid-cols-[auto_1fr] md:gap-14 lg:mt-16"
    >
      <div className="relative mx-auto size-56 md:size-72" aria-hidden="true">
        <Blob shape="pebble" className="absolute inset-0 rotate-12 bg-paper" />
        <div className="absolute top-4 right-2 size-16 rotate-12 rounded-xl bg-red" />
        <span className="display absolute inset-0 grid place-items-center text-[9rem] text-orange md:text-[11rem]">0</span>
      </div>
      <div>
        <h2 className="display text-[clamp(2.2rem,6vw,4.5rem)] text-balance">
          {noCollection ? 'Nothing collected yet' : 'Nothing in the vault matches'}
        </h2>
        <p className="mt-4 max-w-lg text-lg text-ink-soft">
          {noCollection
            ? 'Tap the heart on any work to keep it here. Your picks are saved in this browser only.'
            : params.q
              ? `No work has “${params.q}” in its title, category or medium${params.cat !== 'all' ? ` within ${categoryLabel(params.cat)}` : ''}${params.fav ? ' among your collected pieces' : ''}. Try a shorter word, or clear the filters.`
              : 'No works fit this combination of filters.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-ink" onClick={() => navigate('/gallery')}>
            Show all {artworks.length} works
          </button>
          {params.q && (
            <button
              type="button"
              className="btn btn-line"
              onClick={() => navigate(galleryPath({ ...params, q: '' }), true)}
            >
              Clear search only
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
