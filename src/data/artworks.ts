// Artwork catalogue for ART VAULT.
// Images live in /public/art as WebP: <id>.webp (full) and <id>-sm.webp (thumbnail).
// Dates come from the artist (see the dates map below).

export const categories = [
  { slug: 'illustrations', label: 'Illustrations' },
  { slug: 'portraits', label: 'Portraits' },
  { slug: 'character-design', label: 'Character Design' },
  { slug: 'comics', label: 'Comics' },
  { slug: 'flyers', label: 'Flyers' },
  { slug: 'experimental', label: 'Experimental' },
] as const

export type CategorySlug = (typeof categories)[number]['slug']

export interface Artwork {
  id: string
  title: string
  category: CategorySlug
  /** Extra categories this piece also appears under. */
  alsoIn?: CategorySlug[]
  /** Pixel size of the full image. */
  width: number
  height: number
  /** The tool it was made in, e.g. 'Procreate'. */
  medium: string
  /** Image file type in /public/art (defaults to webp). */
  ext?: 'webp' | 'jpg'
  /** A short description of the piece. */
  description?: string
  /** When the piece was made, e.g. 'August 2026'. */
  date?: string
}

/** When each piece was made. */
const dates: Record<string, string> = {
  'mercy': 'July 2026',
  'rooftop-creature': 'July 2026',
  'portrait-in-blue': 'July 2026',
  'power-study': 'July 2026',
  'line-art-smirk': 'July 2026',
  'flame-and-blade': 'August 2026',
  'burning-gaze': 'August 2026',
  'line-art-grin': 'August 2026',
  'grin-in-the-clouds': 'August 2026',
  'watch-hand': 'August 2026',
  'chrono-character-sheet': 'September 2026',
  'haven-character-sheet': 'September 2026',
  'portrait-in-gold': 'September 2026',
  'full-body-pose': 'September 2026',
  'my-mom-is-a-legend-cover': 'October 2026',
  'my-mom-is-a-legend-pages': 'October 2026',
  'comic-page-night-office': 'October 2026',
  'pencil-layout': 'October 2026',
  'flyer-obey': 'August 2026',
  'flyer-revival-encounter': 'August 2026',
  'hooded-crew': 'November 2026',
  'sailor-and-chicks': 'November 2026',
  'comic-page-in-progress': 'November 2026',
  'sketch-studies': 'November 2026',
  'oros-character-sheet': '7 December 2025',
}

/** Tool used and a short description of each piece. */
const details: Record<string, { medium: string; description: string }> = {
  'my-mom-is-a-legend-cover': { medium: 'Procreate', description: 'Cover for Vol. 1 of my comedy comic series. A mother in an orange dress and red headscarf towers over the frame holding a glowing wooden spoon, while her son grins nervously below.' },
  'chrono-character-sheet': { medium: 'Procreate', description: 'Character sheet for Chronelius (Chrono), the time traveller: a full-body pose, close-ups and front and back turnarounds in his white tech outfit with yellow straps and the hourglass insignia.' },
  'oros-character-sheet': { medium: 'Sketchbook', description: 'Character sheet for Oros, the fallen Sun God of Flamebound: a horned, skeletal figure with a wide toothy grin and green-yellow eyes, shown as a portrait, side profile and full body, with his flame-heart floating above his head.' },
  'flame-and-blade': { medium: 'Procreate', description: 'Soul Flame and King seen from behind against the dark: one with a head of fire, the other with a giant sword across his back, their scarred backs lit by the flames.' },
  'mercy': { medium: 'Procreate', description: 'A full-body portrait of Mercy, standing on one leg and smiling in a brown top, beige cargo skirt and sandals, set against a hand-drawn maze pattern.' },
  'haven-character-sheet': { medium: 'Procreate', description: 'Character sheet for Madz, the lead of HAVEN: head views, expressions, full-body turnarounds, a low-angle shot and silhouettes, with notes on his personality.' },
  'comic-page-night-office': { medium: 'Procreate', description: 'A finished page from HAVEN #1, Sure Odds: Madz watches his football bet end 0–0 in his hostel room at night and collapses back in his chair. Black and white with halftone shading.' },
  'grin-in-the-clouds': { medium: 'Procreate', description: 'An upside-down character with a huge afro and a wide grin, falling through a blue sky with clouds rushing past.' },
  'rooftop-creature': { medium: 'Procreate, over a photograph', description: 'A red, many-eyed cartoon monster drawn into a real street photograph, crouching on top of a red-brick building above a diner.' },
  'hooded-crew': { medium: 'Procreate', description: 'Four poses of one character in a green zip-up jacket and wide black trousers — hiding behind his collar, crouching and wearing a metal mask — with the words “Nov has come” and “444”.' },
  'portrait-in-blue': { medium: 'Procreate', description: 'A portrait titled “Not Your Gurl Faye”: a young woman with long braids and a black headwrap, in a yellow top, against a blue panel of hand-drawn book and study doodles.' },
  'burning-gaze': { medium: 'Procreate', description: 'Soul Flame up close: a head engulfed in orange-and-yellow fire, blank white eyes and a quiet, burning stare.' },
  'my-mom-is-a-legend-pages': { medium: 'Procreate', description: 'A page in progress from My Mom Is A Legend: mother and son face off in orange and brown, a slipper raised, with the speech bubbles still sketched in.' },
  'portrait-in-gold': { medium: 'Procreate', description: 'A portrait on bright orange: a young man resting his face on his hand, a silver ring on his finger, beside glossy orange bubble lettering.' },
  'watch-hand': { medium: 'Procreate', description: 'Fan art of Ben 10: a grinning teen with spiky brown hair, a pale green shirt and baggy red cargo trousers, showing off a detailed alien watch glowing green on his wrist.' },
  'sailor-and-chicks': { medium: 'Procreate', description: 'A girl with flowing white hair, green eyes and a blue sailor-style outfit with red bows, surrounded by three cheerful little yellow creatures and sparkles.' },
  'comic-page-in-progress': { medium: 'Procreate', description: 'A page in progress from HAVEN #1, Sure Odds, set at a cybercafe: Madz and a frustrated co-worker trade looks, and a phone shows missed calls from Nasir.' },
  'power-study': { medium: 'Procreate', description: 'Fan art of Son Goku: a muscular, shirtless figure with black-and-gold hair in torn orange trousers, holding a small glowing orb, with the pencil sketch still visible around him.' },
  'full-body-pose': { medium: 'Procreate', description: 'A dramatic low-angle full-body pose: a young man with an afro and moustache in a navy-and-gold polo, wide grey trousers and chunky black shoes.' },
  'pencil-layout': { medium: 'Procreate', description: 'A rough pencil layout for a comic page: a grinning character punches through a swirling portal, ending on a figure standing over the aftermath — “splat”.' },
  'line-art-grin': { medium: 'Procreate', description: 'Clean line art for the falling, grinning character, inked over the red pencil sketch.' },
  'sketch-studies': { medium: 'Procreate', description: 'Red-pencil expression studies of a curly-haired character: shocked, wide-eyed and mid-sentence.' },
  'flyer-obey': { medium: 'Procreate and Canva', description: 'Event flyer for a Christian Students Fellowship International meeting. A huge stacked “OBEY” headline and a red Ephesians 6:1 quote sit against a dark, grainy close-up of a lamb, with the date, time and venue in a slanted info strip.' },
  'flyer-revival-encounter': { medium: 'Procreate and Canva', description: 'Event flyer for a Christian Students Fellowship International revival service. Bold “REVIVAL” and “ENCOUNTER” lettering in warm gold and cream frames the guest minister, over a glowing amber background with icons for the date, time and venue.' },
  'line-art-smirk': { medium: 'Procreate', description: 'The finished line art of the falling, grinning character before colour.' },
}

const w = (
  id: string,
  title: string,
  category: CategorySlug,
  width: number,
  height: number,
  alsoIn?: CategorySlug[],
): Artwork => ({
  id,
  title,
  category,
  width,
  height,
  alsoIn,
  medium: details[id]?.medium ?? 'Digital',
  description: details[id]?.description,
  date: dates[id],
})

/** Curated order — this is the default "hang" of the gallery. */
export const artworks: Artwork[] = [
  w('my-mom-is-a-legend-cover', 'My Mom Is A Legend — Vol. 1 cover', 'comics', 1131, 1600),
  w('oros-character-sheet', 'Oros — the fallen Sun God (Flamebound)', 'character-design', 1152, 1536),
  w('chrono-character-sheet', 'Chronelius (Chrono) — character sheet', 'character-design', 1254, 1254),
  w('flame-and-blade', 'Soul King', 'illustrations', 1011, 1600),
  w('mercy', 'Mercy', 'portraits', 1131, 1600),
  w('haven-character-sheet', 'Madz — HAVEN character sheet', 'character-design', 1312, 1199),
  w('comic-page-night-office', 'HAVEN #1: Sure Odds — the bet', 'comics', 1054, 1600),
  w('grin-in-the-clouds', 'Grin in the clouds', 'portraits', 1131, 1600),
  w('rooftop-creature', 'Rooftop creature', 'illustrations', 688, 1552),
  w('hooded-crew', 'JPI 444', 'character-design', 1254, 1254),
  w('portrait-in-blue', 'Portrait in blue', 'portraits', 1600, 1600),
  w('burning-gaze', 'Soul Flame', 'illustrations', 1550, 1600, ['character-design']),
  w('my-mom-is-a-legend-pages', 'My Mom Is A Legend — pages in progress', 'comics', 1524, 1297),
  w('portrait-in-gold', 'Portrait in gold', 'portraits', 1080, 1080),
  w('watch-hand', 'Ben 10 — fan art', 'character-design', 1112, 1600),
  w('sailor-and-chicks', 'Sailor and chicks', 'illustrations', 1600, 1600),
  w('comic-page-in-progress', 'HAVEN #1: Sure Odds — page in progress', 'comics', 1053, 1600),
  w('power-study', 'Son Goku — fan art', 'illustrations', 1600, 1600),
  w('full-body-pose', 'Full-body pose in progress', 'character-design', 1156, 1550),
  w('pencil-layout', 'Pencil page layout', 'comics', 1034, 1600),
  { ...w('flyer-revival-encounter', 'Revival Encounter — event flyer', 'flyers', 1131, 1600), ext: 'jpg' },
  { ...w('flyer-obey', 'OBEY — event flyer', 'flyers', 1600, 1600), ext: 'jpg' },
  w('line-art-grin', 'Line art — grin', 'experimental', 1600, 1131),
  w('sketch-studies', 'Sketch studies', 'experimental', 1112, 1600),
  w('line-art-smirk', 'Line art — smirk', 'experimental', 1131, 1600),
]

const base = import.meta.env.BASE_URL

export const fullSrc = (a: Artwork) => `${base}art/${a.id}.${a.ext ?? 'webp'}`
export const thumbSrc = (a: Artwork) => `${base}art/${a.id}-sm.${a.ext ?? 'webp'}`

export const categoryLabel = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug)?.label ?? slug

export const isCategorySlug = (v: string | null): v is CategorySlug =>
  !!v && categories.some((c) => c.slug === v)

export const inCategory = (a: Artwork, c: CategorySlug) =>
  a.category === c || !!a.alsoIn?.includes(c)

export const countIn = (c: CategorySlug) => artworks.filter((a) => inCategory(a, c)).length

export const findArtwork = (id: string) => artworks.find((a) => a.id === id)

/** Catalogue number, 1-based, from the curated order. */
export const catalogueNo = (a: Artwork) =>
  String(artworks.findIndex((x) => x.id === a.id) + 1).padStart(2, '0')

export const formatLabel = (a: Artwork) => {
  const r = a.width / a.height
  if (r > 1.08) return 'Landscape'
  if (r < 0.92) return 'Portrait'
  return 'Square'
}
