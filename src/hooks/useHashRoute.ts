import { useSyncExternalStore } from 'react'

export interface Route {
  /** Path + query without the leading '#', e.g. `/gallery?cat=comics`. */
  raw: string
  segments: string[]
  query: URLSearchParams
}

export function parseRoute(raw: string): Route {
  const clean = raw.replace(/^#/, '') || '/'
  const [path, search = ''] = clean.split('?')
  return {
    raw: clean,
    segments: path.split('/').filter(Boolean).map(decodeURIComponent),
    query: new URLSearchParams(search),
  }
}

/** Hash-based navigation. `replace` updates the URL without adding history. */
export function navigate(to: string, replace = false) {
  if (replace) {
    history.replaceState(null, '', `#${to}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    window.location.hash = to
  }
}

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getSnapshot = () => window.location.hash

export function useHashRoute(): string {
  return useSyncExternalStore(subscribe, getSnapshot).replace(/^#/, '') || '/'
}
