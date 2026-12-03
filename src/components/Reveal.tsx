import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/** Scroll-triggered fade/slide. Plays once, then stays fully visible. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  rotate = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  /** Start rotation in degrees; settles to 0. */
  rotate?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Staggered entrance for content that is visible on first paint. */
export function Enter({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
