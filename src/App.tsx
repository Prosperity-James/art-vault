import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import type { ViewName } from './components/Header'
import { Lightbox } from './components/Lightbox'
import { ShapeDefs } from './components/Shapes'
import { categoryLabel, findArtwork } from './data/artworks'
import { readParams, selectArtworks } from './data/query'
import { useCollected } from './hooks/useCollected'
import { navigate, parseRoute, useHashRoute } from './hooks/useHashRoute'
import { Artist } from './views/Artist'
import { Gallery } from './views/Gallery'
import { Home } from './views/Home'
import { NotFound } from './views/NotFound'

function viewOf(segments: string[]): ViewName {
  if (segments.length === 0) return 'home'
  if (segments.length === 1 && segments[0] === 'gallery') return 'gallery'
  if (segments.length === 1 && segments[0] === 'artist') return 'artist'
  return 'missing'
}

export default function App() {
  const raw = useHashRoute()
  const route = useMemo(() => parseRoute(raw), [raw])
  const { ids: collected } = useCollected()

  // `#/work/<id>` opens the viewer on top of whichever view was showing before
  // (the gallery when the link is opened directly).
  const isWork = route.segments[0] === 'work' && route.segments.length === 2
  const artwork = isWork ? findArtwork(route.segments[1]) : undefined
  const [lastBase, setLastBase] = useState('/gallery')
  if (!isWork && raw !== lastBase) setLastBase(raw)

  const base = useMemo(() => parseRoute(artwork ? lastBase : raw), [artwork, lastBase, raw])
  const view: ViewName = isWork && !artwork ? 'missing' : viewOf(base.segments)
  const params = useMemo(() => readParams(base.query), [base])
  const list = useMemo(() => selectArtworks(params, collected), [params, collected])

  // The viewer steps through the gallery selection as it was when it opened, so
  // un-collecting a piece inside the viewer does not pull the list from under it.
  const [sequence, setSequence] = useState(list)
  const [wasOpen, setWasOpen] = useState(false)
  if (!!artwork !== wasOpen) {
    setWasOpen(!!artwork)
    if (artwork) setSequence(view === 'gallery' ? list : [])
  }

  const closeViewer = useCallback(() => navigate(lastBase), [lastBase])

  // Document title per view
  useEffect(() => {
    const site = 'ART VAULT — Digital Art Gallery'
    if (artwork) document.title = `${artwork.title} · ${site}`
    else if (view === 'gallery')
      document.title = `${params.fav ? 'Collected' : params.cat === 'all' ? 'Gallery' : categoryLabel(params.cat)} · ${site}`
    else if (view === 'artist') document.title = `Phantom, the artist · ${site}`
    else if (view === 'missing') document.title = `Not found · ${site}`
    else document.title = site
  }, [artwork, view, params.cat, params.fav])

  // New view → start at the top and hand focus to the main region.
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [view])

  return (
    <MotionConfig reducedMotion="user">
      <ShapeDefs />
      <div inert={!!artwork}>
        <button
          type="button"
          onClick={() => mainRef.current?.focus()}
          className="btn btn-ink sr-only z-50 focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3"
        >
          Skip to content
        </button>
        <Header view={view} collectedOnly={view === 'gallery' && params.fav} />
        <main ref={mainRef} tabIndex={-1} className="overflow-x-clip outline-none">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {view === 'home' && <Home />}
              {view === 'gallery' && <Gallery params={params} list={list} />}
              {view === 'artist' && <Artist />}
              {view === 'missing' && <NotFound kind={isWork ? 'work' : 'page'} />}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>

      <AnimatePresence>
        {artwork && <Lightbox key="viewer" artwork={artwork} sequence={sequence} onClose={closeViewer} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
