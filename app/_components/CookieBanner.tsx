'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDict, useLocale } from './LangProvider'
import { useBrowserValue } from '../_hooks/useBrowserValue'
import { CONSENT_EVENT, CONSENT_KEY } from './MetaPixel'

export default function CookieBanner() {
  // Server + hydration assume a stored choice, so the banner never flashes before localStorage is read.
  const stored = useBrowserValue(() => localStorage.getItem(CONSENT_KEY), 'pending')
  const [decided, setDecided] = useState(false)
  const visible = !stored && !decided
  const dict = useDict()
  const lang = useLocale()
  const t = dict.cookies

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted')
    window.dispatchEvent(new Event(CONSENT_EVENT))
    setDecided(true)
  }

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined')
    setDecided(true)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-[9999] bg-white border border-gold/30 rounded-lg p-5 shadow-modal"
          role="dialog"
          aria-label="Cookie consent"
        >
          <p className="text-ink/80 text-sm leading-relaxed mb-4">
            {t.messagePart1}{' '}
            <span className="text-gold">{t.accept}</span>
            {t.messagePart2}{' '}
            <a href={`/${lang}/privacy`} className="text-gold/80 underline cursor-pointer hover:text-gold">
              {t.privacyLink}
            </a>
            {t.messageEnd}
          </p>
          <div className="flex gap-3">
            <button
              onClick={accept}
              className="flex-1 bg-btn text-btn-text text-xs font-medium py-2.5 rounded-sm hover:bg-btn-hover transition-colors cursor-pointer"
            >
              {t.accept}
            </button>
            <button
              onClick={decline}
              className="flex-1 border border-gold/30 text-ink/60 text-xs py-2.5 rounded-sm hover:text-ink hover:border-gold/60 transition-colors cursor-pointer"
            >
              {t.decline}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
