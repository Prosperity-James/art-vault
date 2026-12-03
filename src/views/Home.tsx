import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArtCard } from '../components/ArtCard'
import { ArtImage } from '../components/ArtImage'
import { Enter, Reveal } from '../components/Reveal'
import { Blob, Curve, RingText, clip } from '../components/Shapes'
import { artist } from '../data/artist'
import { artworks, catalogueNo, categories, countIn, findArtwork, inCategory, thumbSrc } from '../data/artworks'
import type { Artwork } from '../data/artworks'

const pick = (id: string): Artwork => findArtwork(id) ?? artworks[0]

const heroMain = pick('flame-and-blade')
const heroSide = pick('portrait-in-gold')
const heroDot = pick('grin-in-the-clouds')

const selected = [
  { art: pick('my-mom-is-a-legend-cover'), cls: 'lg:col-start-6 lg:col-span-3' },
  { art: pick('hooded-crew'), cls: 'mt-10 lg:col-start-9 lg:col-span-4 lg:mt-36' },
  { art: pick('portrait-in-blue'), cls: 'lg:col-start-1 lg:col-span-4 lg:mt-4' },
  { art: pick('comic-page-night-office'), cls: 'mt-10 lg:col-start-6 lg:col-span-3 lg:mt-14' },
  { art: pick('burning-gaze'), cls: 'lg:col-start-10 lg:col-span-3 lg:mt-24' },
]

function Hero() {
  const { scrollY } = useScroll()
  const ySlow = useTransform(scrollY, [0, 700], [0, -50])
  const yFast = useTransform(scrollY, [0, 700], [0, -120])
  const spin = useTransform(scrollY, [0, 700], [0, 24])

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="paper-grain absolute inset-0" />
      <div className="relative mx-auto grid max-w-[96rem] gap-x-8 gap-y-10 px-4 pt-7 pb-6 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-9 lg:pb-4">
        {/* ── Words ── */}
        <div className="relative z-10 lg:col-span-7">
          <Enter>
            <p className="folio flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
              <span className="inline-block size-2.5 rotate-12 bg-orange" aria-hidden="true" />
              Digital art gallery
              <span aria-hidden="true">/</span>
              {artworks.length} works
              <span aria-hidden="true">/</span>
              {artist.studio}
            </p>
          </Enter>

          <h1 className="display mt-4 text-[clamp(5.4rem,27vw,10rem)] sm:text-[clamp(8rem,22vw,12rem)] lg:mt-5 lg:text-[min(15.2vw,15.5rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Art
              </motion.span>
            </span>
            <span className="-mt-[0.1em] block overflow-hidden pr-[0.08em] pb-[0.12em] pl-[0.55em] sm:pl-[0.8em]">
              <motion.span
                className="block text-orange italic"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Vault
              </motion.span>
            </span>
          </h1>

          <Enter delay={0.3} className="mt-3 grid gap-6 sm:grid-cols-[minmax(0,26rem)_auto] sm:items-end lg:mt-1">
            <p className="text-lg leading-snug text-ink-soft lg:text-[1.2rem]">
              Illustrations, portraits, character sheets and comic pages by{' '}
              <a href="#/artist" className="draw font-semibold text-ink">
                {artist.name}
              </a>{' '}
              — hung, filed and ready to be looked at properly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#/gallery" className="btn btn-ink">
                Enter the gallery <ArrowRight aria-hidden="true" className="nudge size-4.5" />
              </a>
              <a href="#/artist" className="btn btn-line">
                Meet the artist
              </a>
            </div>
          </Enter>
        </div>

        {/* ── Collage ── */}
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[26rem] lg:col-span-5 lg:mx-0 lg:aspect-auto lg:h-[min(41rem,calc(100vh-7.5rem))] lg:min-h-[32rem] lg:max-w-none">
          <motion.div style={{ y: ySlow }} className="absolute inset-0">
            <Enter delay={0.15} y={0} className="absolute top-[4%] right-[-6%] h-[88%] w-[86%]">
              <Blob shape="pebble" className="h-full w-full rotate-[-8deg] bg-orange" />
            </Enter>
            <motion.div
              style={{ rotate: spin }}
              className="absolute bottom-[6%] left-[2%] size-[26%] rounded-[18%] bg-red"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
            <div aria-hidden="true" className="stripes absolute top-[1%] left-[30%] size-[17%] rotate-[18deg] text-ink" />
          </motion.div>

          {/* main piece */}
          <Enter delay={0.25} y={40} className="absolute top-0 right-[5%] h-[90%] w-[58%]">
            <a
              href={`#/work/${heroMain.id}`}
              className="group block h-full w-full"
              aria-label={`View “${heroMain.title}”`}
            >
              <div className="h-full w-full bg-ink" style={clip('slab')}>
                <ArtImage
                  src={thumbSrc(heroMain)}
                  alt={`${heroMain.title} — digital illustration by Phantom`}
                  eager
                  tone="dark"
                  imgClassName="transition-transform duration-700 ease-out-quint group-hover:scale-105"
                />
              </div>
              <span className="folio absolute top-[42%] -right-[7%] origin-right rotate-90 whitespace-nowrap text-ink max-lg:hidden">
                No. {catalogueNo(heroMain)} — {heroMain.title}
              </span>
            </a>
          </Enter>

          {/* tilted square */}
          <motion.div style={{ y: yFast }} className="absolute bottom-[3%] left-[6%] w-[44%]">
            <Enter delay={0.45} y={40}>
              <a
                href={`#/work/${heroSide.id}`}
                className="group block -rotate-[7deg] transition-transform duration-500 ease-out-quint hover:-rotate-3"
                aria-label={`View “${heroSide.title}”`}
              >
                <div className="aspect-square border-[5px] border-cream bg-paper shadow-[8px_8px_0_0_var(--color-ink)]" >
                  <ArtImage
                    src={thumbSrc(heroSide)}
                    alt={`${heroSide.title} — digital portrait by Phantom`}
                    eager
                    imgClassName="transition-transform duration-700 ease-out-quint group-hover:scale-105"
                  />
                </div>
              </a>
            </Enter>
          </motion.div>

          {/* small round piece */}
          <Enter delay={0.6} y={20} className="absolute top-[9%] left-[3%] w-[27%]">
            <a
              href={`#/work/${heroDot.id}`}
              className="group block aspect-square rotate-6 transition-transform duration-500 ease-out-quint hover:rotate-0"
              aria-label={`View “${heroDot.title}”`}
              style={clip('pebble')}
            >
              <ArtImage
                src={thumbSrc(heroDot)}
                alt={`${heroDot.title} — digital portrait by Phantom`}
                eager
                imgClassName="transition-transform duration-700 ease-out-quint group-hover:scale-110"
              />
            </a>
          </Enter>

          <Enter delay={0.75} y={0} className="absolute right-[-2%] bottom-[-1%] w-[30%] max-w-40">
            <div className="relative grid place-items-center rounded-full bg-cream text-ink">
              <RingText text="OPEN ALL HOURS • LOOK CLOSER • " className="w-full" />
              <ArrowUpRight aria-hidden="true" className="absolute size-[28%] text-orange" strokeWidth={2.4} />
            </div>
          </Enter>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = [...categories.map((c) => c.label), 'Digital']
  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`px-6 ${i % 2 ? 'display-i' : 'font-display font-black tracking-tight'}`}>{w}</span>
          <span className={`inline-block size-3 rotate-45 ${i % 2 ? 'bg-orange-bright' : 'bg-cream'}`} />
        </span>
      ))}
    </span>
  )
  return (
    <div aria-hidden="true" className="relative z-10 -my-2 overflow-hidden py-3">
      <div className="-mx-4 -rotate-[1.6deg] bg-ink py-3 text-[clamp(1.5rem,3.2vw,2.75rem)] text-cream sm:py-4">
        <div className="flex w-max animate-marquee">
          {row}
          {row}
          {row}
          {row}
        </div>
      </div>
    </div>
  )
}

function Selected() {
  return (
    <section aria-labelledby="selected-title" className="relative mx-auto max-w-[96rem] px-4 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-24">
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-12 lg:gap-y-0">
        <Reveal className="col-span-2 lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <p className="folio text-orange-deep">On the wall now</p>
          <h2 id="selected-title" className="display mt-3 text-[clamp(3.4rem,15vw,8rem)] lg:text-[min(8.4vw,8.5rem)]">
            Selected <span className="block pl-[0.6em] font-normal italic">works</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg text-ink-soft">
            Five pieces pulled from the vault to start with. The other {artworks.length - selected.length} are a click away.
          </p>
          <a href="#/gallery" className="btn btn-line mt-6">
            See all {artworks.length} <ArrowRight aria-hidden="true" className="nudge size-4.5" />
          </a>
        </Reveal>
        {selected.map(({ art, cls }, i) => (
          <Reveal key={art.id} delay={(i % 3) * 0.08} className={cls} rotate={i % 2 ? 1.5 : -1.5}>
            <ArtCard artwork={art} variant={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CategoryIndex() {
  return (
    <section aria-labelledby="cat-title" className="on-dark relative mt-10">
      <Curve variant="wave" className="text-ink" />
      <div className="relative -mt-px bg-ink text-cream">
        <div aria-hidden="true" className="absolute top-10 right-[6%] hidden size-40 rotate-12 rounded-[2rem] border-2 border-orange/60 lg:block" />
        <div className="mx-auto max-w-[96rem] px-4 pt-6 pb-20 sm:px-8 lg:px-12 lg:pb-28">
          <Reveal>
            <p className="folio text-orange-bright">Filed under</p>
            <h2 id="cat-title" className="display mt-3 text-[clamp(2.8rem,9vw,7rem)]">
              Six <span className="font-normal text-orange-bright italic">drawers</span>
            </h2>
          </Reveal>

          <ul className="mt-10 border-t border-cream/25 lg:mt-14">
            {categories.map((c, i) => {
              const thumbs = artworks.filter((a) => inCategory(a, c.slug)).slice(0, 3)
              const n = countIn(c.slug)
              return (
                <li key={c.slug} className="border-b border-cream/25">
                  <Reveal delay={i * 0.05} y={18}>
                    <a
                      href={`#/gallery?cat=${c.slug}`}
                      className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 py-5 sm:grid-cols-[4rem_minmax(0,1fr)_auto_auto] sm:gap-6 lg:py-6"
                    >
                      <span className="folio text-cream/60">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[clamp(1.75rem,6.4vw,5rem)] leading-none font-black tracking-tight transition-[transform,color] duration-500 ease-out-quint group-hover:translate-x-3 group-hover:text-orange-bright group-focus-visible:translate-x-3 group-focus-visible:text-orange-bright">
                        {c.label}
                      </span>
                      <span aria-hidden="true" className="hidden items-center pr-4 sm:flex">
                        {thumbs.map((a, k) => (
                          <span
                            key={a.id}
                            className="-ml-5 block h-20 w-16 overflow-hidden rounded-lg border-2 border-ink bg-ink-soft transition-transform duration-500 ease-out-quint first:ml-0 lg:h-24 lg:w-20"
                            style={{ transform: `rotate(${(k - 1) * 7}deg)`, transitionDelay: `${k * 40}ms` }}
                          >
                            <img
                              src={thumbSrc(a)}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </span>
                        ))}
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="folio text-cream/75">
                          {n} {n === 1 ? 'work' : 'works'}
                        </span>
                        <span className="hidden size-10 place-items-center rounded-full border border-cream/50 sm:grid transition-all duration-500 ease-out-quint group-hover:rotate-[-45deg] group-hover:border-orange-bright group-hover:bg-orange-bright group-hover:text-ink sm:size-12">
                          <ArrowRight aria-hidden="true" className="size-5" />
                        </span>
                      </span>
                    </a>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
        <Curve variant="scoop" className="text-cream" />
      </div>
    </section>
  )
}

function ArtistTeaser() {
  return (
    <section aria-labelledby="teaser-title" className="relative -mt-px overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-[96rem] items-center gap-10 px-4 pt-10 pb-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-14 lg:pb-24">
        <Reveal className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-2 lg:max-w-sm" rotate={-3}>
          <div aria-hidden="true" className="absolute -top-5 -left-6 size-2/3 rotate-[-10deg] rounded-[2rem] bg-orange" />
          <div aria-hidden="true" className="stripes absolute -right-6 -bottom-6 size-1/3 text-red" />
          <div className="relative aspect-[4/5] bg-ink" style={clip('bean')}>
            <ArtImage src={artist.portrait} alt={`Portrait of ${artist.name}`} tone="dark" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <p className="folio text-orange-deep">The hand behind it</p>
          <h2 id="teaser-title" className="display-i mt-4 text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.08] text-balance">
            “{artist.bio}”
          </h2>
          <a href="#/artist" className="btn btn-ink mt-8">
            About {artist.name} <ArrowRight aria-hidden="true" className="nudge size-4.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Selected />
      <CategoryIndex />
      <ArtistTeaser />
    </>
  )
}
