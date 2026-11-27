import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal>
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
        <h2 className="mb-10 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

export function CopyButton({ text, label = 'Copy email' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setDone(true); setTimeout(() => setDone(false), 1800)
  }
  return (
    <button onClick={copy} className="btn-ghost" aria-live="polite">
      {done ? <Check size={16} /> : <Copy size={16} />}{done ? 'Copied!' : label}
    </button>
  )
}
