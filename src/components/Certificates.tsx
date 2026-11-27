import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Eye, ShieldCheck, X } from 'lucide-react'
import { certificates } from '../data/content'
import { profile } from '../data/profile'
import { Reveal, Section } from './ui'
import { useFancyMotion } from '../hooks/useMotion'

type Cert = (typeof certificates)[number]

function Card({ c, onOpen }: { c: Cert; onOpen: () => void }) {
  const fancy = useFancyMotion()
  return (
    <motion.article whileHover={fancy ? { rotateX: 4, rotateY: -6, y: -6 } : undefined} transition={{ type: 'spring', stiffness: 200, damping: 18 }} style={{ transformPerspective: 900 }} className="glass overflow-hidden rounded-3xl p-4">
      <button onClick={onOpen} aria-label={`Preview ${c.title} certificate`} className="block w-full overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-electric/10">
        <img src={c.image} alt={`${c.title} certificate from ${c.org}, issued to ${profile.name}`} loading="lazy" className="w-full" />
      </button>
      <div className="px-2 pb-2 pt-4">
        <p className="font-mono text-xs uppercase tracking-wider text-cyan">{c.org}</p>
        <h3 className="mt-1 text-xl font-semibold text-white">{c.title}</h3>
        <p className="text-sm text-slate-400">{c.credential}</p>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-400"><div><dt>Earned</dt><dd className="text-slate-200">{c.date}</dd></div><div><dt>Credential ID</dt><dd className="font-mono text-slate-200">{c.credentialId}</dd></div></dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={onOpen} className="btn-primary !py-2"><Eye size={15} />View Certificate</button>
          <a href={c.pdf} download className="btn-ghost !py-2"><Download size={15} />Download PDF</a>
          {c.verifyUrl && <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2"><ShieldCheck size={15} />Verify</a>}
        </div>
      </div>
    </motion.article>
  )
}

export default function Certificates() {
  const [open, setOpen] = useState<Cert | null>(null)
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open])
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => <Reveal key={c.id} delay={i * 0.1}><Card c={c} onOpen={() => setOpen(c)} /></Reveal>)}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={`${open.title} certificate`} onClick={(e) => e.stopPropagation()} initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-2xl bg-panel p-3">
              <button autoFocus onClick={() => setOpen(null)} aria-label="Close preview" className="btn-ghost absolute right-3 top-3 !p-2"><X size={18} /></button>
              <img src={open.image} alt={`${open.title} certificate`} className="w-full rounded-xl bg-white" />
              <div className="p-3 text-center"><a href={open.pdf} download className="btn-primary"><Download size={16} />Download original PDF</a></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-8 text-sm text-slate-500">More credentials will appear here as they are earned.</p>
    </Section>
  )
}
