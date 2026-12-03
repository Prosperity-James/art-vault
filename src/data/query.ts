import { artworks, categoryLabel, inCategory, isCategorySlug } from './artworks'
import type { Artwork, CategorySlug } from './artworks'

export const sortOptions = [
  { key: 'curated', label: 'Curated order' },
  { key: 'az', label: 'Title A – Z' },
  { key: 'za', label: 'Title Z – A' },
  { key: 'tall', label: 'Tallest first' },
  { key: 'wide', label: 'Widest first' },
] as const

export type SortKey = (typeof sortOptions)[number]['key']

export interface GalleryParams {
  cat: CategorySlug | 'all'
  q: string
  sort: SortKey
  fav: boolean
}

export const defaultParams: GalleryParams = { cat: 'all', q: '', sort: 'curated', fav: false }

const isSort = (v: string | null): v is SortKey => !!v && sortOptions.some((s) => s.key === v)

export function readParams(query: URLSearchParams): GalleryParams {
  const cat = query.get('cat')
  const sort = query.get('sort')
  return {
    cat: isCategorySlug(cat) ? cat : 'all',
    q: query.get('q') ?? '',
    sort: isSort(sort) ? sort : 'curated',
    fav: query.get('fav') === '1',
  }
}

/** Builds a gallery route such as `/gallery?cat=comics&q=haven`. */
export function galleryPath(p: Partial<GalleryParams> = {}): string {
  const q = new URLSearchParams()
  if (p.cat && p.cat !== 'all') q.set('cat', p.cat)
  if (p.q) q.set('q', p.q)
  if (p.sort && p.sort !== 'curated') q.set('sort', p.sort)
  if (p.fav) q.set('fav', '1')
  const s = q.toString()
  return s ? `/gallery?${s}` : '/gallery'
}

const haystack = (a: Artwork) =>
  [a.title, categoryLabel(a.category), ...(a.alsoIn ?? []).map(categoryLabel), a.medium]
    .join(' ')
    .toLowerCase()

export function selectArtworks(p: GalleryParams, favourites: ReadonlySet<string>): Artwork[] {
  const tokens = p.q.toLowerCase().split(/\s+/).filter(Boolean)
  const cat = p.cat
  const list = artworks.filter((a) => {
    if (cat !== 'all' && !inCategory(a, cat)) return false
    if (p.fav && !favourites.has(a.id)) return false
    if (tokens.length) {
      const h = haystack(a)
      if (!tokens.every((t) => h.includes(t))) return false
    }
    return true
  })
  switch (p.sort) {
    case 'az':
      return list.sort((a, b) => a.title.localeCompare(b.title))
    case 'za':
      return list.sort((a, b) => b.title.localeCompare(a.title))
    case 'tall':
      return list.sort((a, b) => a.width / a.height - b.width / b.height)
    case 'wide':
      return list.sort((a, b) => b.width / b.height - a.width / a.height)
    default:
      return list
  }
}
