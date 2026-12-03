import { ArrowRight, ArrowUpRight, AtSign, Mail } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArtImage } from '../components/ArtImage'
import { Enter, Reveal } from '../components/Reveal'
import { Blob, Curve, RingText, clip } from '../components/Shapes'
import { artist } from '../data/artist'
import { artworks, categories, countIn, inCategory, thumbSrc } from '../data/artworks'

const tiles = [
  { bg: 'bg-orange text-ink', turn: '-rotate-3', shape: 'rounded-tl-[3rem]', mark: 'rounded-full border-[10px] border-ink/80' },
  { bg: 'bg-ink text-cream', turn: 'rotate-2', shape: 'rounded-br-[3rem]', mark: 'rotate-12 rounded-2xl bg-orange' },
  { bg: 'bg-red text-cream', turn: '-rotate-1', shape: 'rounded-tr-[3rem]', mark: 'stripes text-cream' },
  { bg: 'bg-paper text-ink', turn: 'rotate-3', shape: 'rounded-bl-[3rem]', mark: 'rounded-t-full rotate-[-20deg] bg-red' },
]

export function Artist() {
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 800], [0, -70])
  const turn = useTransform(scrollY, [0, 800], [-9, 8])
  const max = Math.max(...categories.map((c) => countIn(c.slug)))

  return (
    <>
      {/* ── Opening spread ── */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="paper-grain absolute inset-0" />
        <div className="relative mx-auto grid max-w-[96rem] gap-x-10 gap-y-8 px-4 pt-8 pb-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-10 lg:pb-6">
          <div className="relative z-10 lg:col-span-7">
            <Enter>
              <p className="folio flex items-center gap-3 text-ink-soft">
                <span className="inline-block size-2.5 rotate-12 bg-orange" aria-hidden="true" />
                The artist / {artist.studio}
              </p>
            </Enter>
            <h1 className="display mt-4 text-[clamp(3.6rem,19vw,9rem)] md:text-[clamp(8rem,19vw,11rem)] lg:text-[min(11.2vw,11.5rem)]">
              <span className="block overflow-hidden pr-[0.06em] pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  Phan
                  <span className="text-orange italic">tom</span>
                </motion.span>
              </span>
            </h1>
            <Enter delay={0.25} className="mt-4 lg:mt-6 lg:pl-[8%]">
              <p className="display-i max-w-[38rem] text-[clamp(1.5rem,2.9vw,2.6rem)] leading-[1.1] text-balance">
                “{artist.bio}”
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#/gallery" className="btn btn-ink">
                  See the work <ArrowRight aria-hidden="true" className="nudge size-4.5" />
                </a>
                <a href={`mailto:${artist.email}`} className="btn btn-line">
                  <Mail aria-hidden="true" className="size-4.5" /> Get in touch
                </a>
              </div>
            </Enter>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] lg:col-span-5 lg:mx-0 lg:aspect-auto lg:h-[min(40rem,calc(100vh-8rem))] lg:min-h-[31rem] lg:max-w-none">
            <motion.div style={{ y: drift }} className="absolute inset-0" aria-hidden="true">
              <motion.div style={{ rotate: turn }} className="absolute top-[3%] right-[2%] h-[62%] w-[68%] rounded-[3rem] bg-orange" />
              <div className="absolute bottom-[4%] left-[3%] size-[30%] rounded-full bg-red" />
              <div className="stripes absolute top-[6%] left-[8%] size-[18%] -rotate-12 text-ink" />
            </motion.div>
            <Enter delay={0.2} y={40} className="absolute top-[7%] right-[10%] bottom-[2%] left-[12%]">
              <div className="h-full w-full bg-ink" style={clip('bean')}>
                <ArtImage src={artist.portrait} alt={`Portrait of ${artist.name}`} eager tone="dark" />
              </div>
            </Enter>
            <Enter delay={0.6} y={0} className="absolute bottom-[1%] left-0 w-[30%] max-w-36">
              <div className="rounded-full bg-cream text-ink">
                <RingText text="PHANTOM ARTZ • ART VAULT • " className="w-full" />
              </div>
            </Enter>
          </div>
        </div>
      </section>

      {/* ── Disciplines ── */}
      <section aria-labelledby="disc-title" className="mx-auto max-w-[96rem] px-4 pt-10 pb-6 sm:px-8 lg:px-12 lg:pt-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="disc-title" className="display text-[clamp(2.6rem,8vw,6.5rem)]">
            Four <span className="font-normal italic">hats</span>
          </h2>
          <p className="max-w-xs text-ink-soft">One person, in their own words. This gallery holds the visual side.</p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-12 lg:grid-cols-4">
          {artist.disciplines.map((d, i) => (
            <li key={d} className={i % 2 ? 'mt-8 lg:mt-12' : ''}>
              <Reveal delay={i * 0.08} rotate={i % 2 ? 4 : -4}>
                <div
                  className={`group flex aspect-[4/5] flex-col justify-between p-4 transition-transform duration-500 ease-out-quint hover:rotate-0 sm:p-6 ${tiles[i].bg} ${tiles[i].turn} ${tiles[i].shape} rounded-xl`}
                >
                  <span className="folio opacity-80">0{i + 1}</span>
                  <span aria-hidden="true" className={`block size-[42%] self-end transition-transform duration-700 ease-out-quint group-hover:rotate-45 ${tiles[i].mark}`} />
                  <span className="font-display text-[clamp(1.35rem,3.4vw,2.9rem)] leading-none font-black tracking-tight">{d}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ── What is in the vault ── */}
      <section aria-labelledby="vault-title" className="mx-auto max-w-[96rem] px-4 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="folio text-orange-deep">Inventory</p>
            <h2 id="vault-title" className="display mt-3 text-[clamp(2.6rem,7vw,5.5rem)]">
              In the <span className="font-normal italic">vault</span>
            </h2>
            <p className="display mt-6 text-[clamp(5rem,13vw,10rem)] text-orange">
              {artworks.length}
              <span className="folio ml-3 align-top text-ink-soft">digital works</span>
            </p>
          </Reveal>
          <ul className="lg:col-span-8 lg:pt-6">
            {categories.map((c, i) => {
              const n = countIn(c.slug)
              const sample = artworks.find((a) => inCategory(a, c.slug))
              return (
                <li key={c.slug}>
                  <Reveal delay={i * 0.06} y={16}>
                    <a
                      href={`#/gallery?cat=${c.slug}`}
                      className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b-2 border-ink/15 py-4 transition-colors duration-300 hover:border-ink sm:grid-cols-[4rem_11rem_1fr_auto] sm:gap-6"
                    >
                      <span className="block size-12 overflow-hidden rounded-full bg-paper sm:size-16" aria-hidden="true">
                        {sample && (
                          <img
                            src={thumbSrc(sample)}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-125"
                          />
                        )}
                      </span>
                      <span className="font-display text-xl font-black tracking-tight sm:text-2xl">{c.label}</span>
                      <span className="hidden h-3 overflow-hidden rounded-full bg-paper sm:block" aria-hidden="true">
                        <motion.span
                          className={`block h-full origin-left rounded-full ${i % 2 ? 'bg-red' : 'bg-orange'}`}
                          style={{ width: `${(n / max) * 100}%` }}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="folio text-ink-soft">
                          {n} {n === 1 ? 'work' : 'works'}
                        </span>
                        <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </span>
                    </a>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* ── Contact ── */}
      <section aria-labelledby="contact-title" className="on-dark relative mt-8">
        <Curve variant="scoop" flip className="text-red" />
        <div className="relative -mt-px overflow-hidden bg-red text-cream">
          <Blob shape="pebble" className="absolute -top-10 -right-24 size-96 rotate-12 bg-red-deep" />
          <div className="relative mx-auto max-w-[96rem] px-4 pt-6 pb-16 sm:px-8 lg:px-12 lg:pb-24">
            <Reveal>
              <p className="folio text-cream/85">Say hello</p>
              <h2 id="contact-title" className="display mt-3 text-[clamp(3rem,10vw,8.5rem)]">
                Find <span className="font-normal italic">Phantom</span>
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-12">
              {artist.links.map((l, i) => (
                <li key={l.label}>
                  <Reveal delay={i * 0.08}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-full min-h-40 flex-col justify-between rounded-[1.75rem] bg-cream p-6 text-ink transition-transform duration-500 ease-out-quint hover:-translate-y-1.5 hover:-rotate-1"
                    >
                      <span className="flex items-center justify-between">
                        <span className="folio text-orange-deep">{l.label}</span>
                        <ArrowUpRight aria-hidden="true" className="size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                      <span className="mt-6 flex items-center gap-1 font-display text-[clamp(1.4rem,2.3vw,2rem)] font-black tracking-tight break-all">
                        <AtSign aria-hidden="true" className="size-6 shrink-0 text-orange" />
                        {l.handle.replace('@', '')}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
              <li>
                <Reveal delay={0.16}>
                  <a
                    href={`mailto:${artist.email}`}
                    className="group flex h-full min-h-40 flex-col justify-between rounded-[1.75rem] bg-ink p-6 text-cream transition-transform duration-500 ease-out-quint hover:-translate-y-1.5 hover:rotate-1"
                  >
                    <span className="flex items-center justify-between">
                      <span className="folio text-orange-bright">Email</span>
                      <Mail aria-hidden="true" className="size-6" />
                    </span>
                    <span className="mt-6 font-display text-[clamp(1.2rem,1.9vw,1.7rem)] leading-tight font-black tracking-tight break-all">
                      {artist.email}
                    </span>
                  </a>
                </Reveal>
              </li>
            </ul>
          </div>
          <Curve variant="wave" className="text-cream" />
        </div>
      </section>
    </>
  )
}
