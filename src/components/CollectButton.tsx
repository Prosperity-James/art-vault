import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { useCollected } from '../hooks/useCollected'

/** Round heart toggle. Persists through the shared "collected" store. */
export function CollectButton({
  id,
  title,
  className = '',
}: {
  id: string
  title: string
  className?: string
}) {
  const { ids, toggle } = useCollected()
  const on = ids.has(id)
  return (
    <motion.button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove “${title}” from collected` : `Collect “${title}”`}
      title={on ? 'Collected — click to remove' : 'Collect'}
      onClick={() => toggle(id)}
      whileTap={{ scale: 0.82 }}
      className={`grid size-11 place-items-center rounded-full border-2 transition-colors duration-300 ${
        on
          ? 'border-red bg-red text-cream'
          : 'border-ink bg-cream text-ink hover:bg-ink hover:text-cream'
      } ${className}`}
    >
      <motion.span
        key={on ? 'on' : 'off'}
        initial={{ scale: 0.5, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 16 }}
        className="grid place-items-center"
      >
        <Heart aria-hidden="true" className="size-[1.15rem]" fill={on ? 'currentColor' : 'none'} strokeWidth={2.2} />
      </motion.span>
    </motion.button>
  )
}
