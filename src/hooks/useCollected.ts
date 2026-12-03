import { useCallback, useMemo, useSyncExternalStore } from 'react'

// "Collected" pieces — a favourites list kept in localStorage and shared by every
// component through a tiny external store.

const KEY = 'art-vault:collected'
const listeners = new Set<() => void>()
let memory = '[]'

function read(): string {
  try {
    return window.localStorage.getItem(KEY) ?? '[]'
  } catch {
    return memory
  }
}

let snapshot = read()

function write(ids: string[]) {
  snapshot = JSON.stringify(ids)
  memory = snapshot
  try {
    window.localStorage.setItem(KEY, snapshot)
  } catch {
    // Storage unavailable (private mode / blocked): keep it in memory for this visit.
  }
  listeners.forEach((l) => l())
}

function parse(s: string): string[] {
  try {
    const v: unknown = JSON.parse(s)
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      snapshot = read()
      cb()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function useCollected() {
  const raw = useSyncExternalStore(subscribe, () => snapshot)
  const ids = useMemo(() => new Set(parse(raw)), [raw])

  const toggle = useCallback((id: string) => {
    const current = parse(snapshot)
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id])
  }, [])

  const clear = useCallback(() => write([]), [])

  return { ids, toggle, clear, count: ids.size }
}
