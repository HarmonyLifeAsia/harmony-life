'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useDict } from './LangProvider'
import { visibleProjects } from '../_data/projects'

interface StatProps {
  numeric: number
  suffix: string
  label: string
  delay: number
}

function Stat({ numeric, suffix, label, delay }: StatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  // Show the final value immediately (no count-up from 0) so a slow link or
  // disabled JS never renders "0".
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center gap-2 text-center"
    >
      <p className="font-serif text-4xl md:text-5xl text-gradient-gold">{numeric}{suffix}</p>
      <p className="text-ink/75 text-[11px] tracking-[0.2em] uppercase font-sans">{label}</p>
    </motion.div>
  )
}

export default function CounterBar() {
  const dict = useDict()
  const t = dict.stats

  const stats = [
    { numeric: visibleProjects.length, suffix: '', label: t.developments },
    { numeric: 10,  suffix: '+', label: t.experience },
    { numeric: 150, suffix: '+', label: t.projectsEurope },
    { numeric: 300, suffix: '+', label: t.sunnyDays },
  ]

  return (
    <section className="py-14 border-y border-gold/15 bg-primary-light/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  )
}
