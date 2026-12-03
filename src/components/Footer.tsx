import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { artist } from '../data/artist'
import { artworks, categories } from '../data/artworks'
import { Curve } from './Shapes'

export function Footer() {
  return (
    <footer className="on-dark relative bg-cream">
      <Curve variant="hill" className="text-ink" />
      <div className="-mt-px bg-ink text-cream">
        <div className="mx-auto max-w-[96rem] px-4 pt-10 pb-8 sm:px-8 lg:px-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-6">
              <p className="display text-[clamp(3.5rem,13vw,11rem)]" aria-hidden="true">
                Art <span className="text-orange-bright italic">Vault</span>
              </p>
              <p className="mt-5 max-w-md text-cream/75">
                {artworks.length} digital works by {artist.name}, kept in one place — browse them, search them, collect the
                ones you like.
              </p>
            </div>

            <nav aria-label="Footer" className="lg:col-span-3">
              <h2 className="folio text-orange-bright">Browse</h2>
              <ul className="mt-4 space-y-2.5 font-semibold">
                <li>
                  <a className="draw" href="#/gallery">
                    All works
                  </a>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <a className="draw" href={`#/gallery?cat=${c.slug}`}>
                      {c.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="draw" href="#/artist">
                    The artist
                  </a>
                </li>
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <h2 className="folio text-orange-bright">Find {artist.name}</h2>
              <ul className="mt-4 space-y-2.5 font-semibold">
                {artist.links.map((l) => (
                  <li key={l.label}>
                    <a className="draw inline-flex flex-wrap items-center gap-x-1.5" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <span className="font-normal text-cream/65">{l.handle}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a className="draw break-all" href={`mailto:${artist.email}`}>
                    {artist.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-cream/25 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-cream/75">Designed &amp; built by Phantom Artz</p>
            <a
              href="../../index.html"
              className="group inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-cream/50 px-4 font-semibold transition-colors duration-300 hover:bg-cream hover:text-ink"
            >
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
