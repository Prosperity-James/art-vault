import { ArrowRight } from 'lucide-react'
import { Enter } from '../components/Reveal'
import { Blob } from '../components/Shapes'

export function NotFound({ kind }: { kind: 'page' | 'work' }) {
  return (
    <section className="relative mx-auto grid min-h-[70vh] max-w-[96rem] items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-[auto_1fr] lg:px-12">
      <div className="relative mx-auto size-56 md:size-80" aria-hidden="true">
        <Blob shape="bean" className="absolute inset-0 -rotate-6 bg-orange" />
        <div className="stripes absolute -right-4 bottom-4 size-20 rotate-12 text-ink" />
        <span className="display absolute inset-0 grid place-items-center text-[7rem] text-cream md:text-[10rem]">?</span>
      </div>
      <Enter>
        <p className="folio text-orange-deep">Empty drawer</p>
        <h1 className="display mt-3 text-[clamp(2.6rem,8vw,6.5rem)] text-balance">
          {kind === 'work' ? 'That piece isn’t in the vault' : 'Nothing is filed here'}
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink-soft">
          {kind === 'work'
            ? 'The link points to an artwork that doesn’t exist (or was renamed).'
            : 'The address doesn’t match any page of the gallery.'}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#/gallery" className="btn btn-ink">
            Open the gallery <ArrowRight aria-hidden="true" className="nudge size-4.5" />
          </a>
          <a href="#/" className="btn btn-line">
            Back to the index
          </a>
        </div>
      </Enter>
    </section>
  )
}
