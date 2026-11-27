import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowDown, ExternalLink, Github, X, AlertTriangle } from 'lucide-react'
import { projects, type Project } from '../data/content'
import { profile } from '../data/profile'
import { Reveal, Section } from './ui'

const tabs = ['Overview', 'Architecture', 'API workflow', 'Database', 'Implementation'] as const

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview')
  const [step, setStep] = useState(0)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="glass max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-panel p-6 sm:rounded-3xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><h3 className="text-2xl font-semibold text-white">{p.name}</h3><p className="text-sm text-cyan">{p.tagline}</p></div>
          <button autoFocus onClick={onClose} aria-label="Close" className="btn-ghost !p-2"><X size={18} /></button>
        </div>
        <div role="tablist" className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm ${tab === t ? 'bg-electric text-white' : 'glass text-slate-300'}`}>{t}</button>)}
        </div>
        <div className="mt-6 text-sm leading-relaxed text-slate-300">
          {tab === 'Overview' && (
            <div className="space-y-4">
              <p>{p.overview}</p>
              {p.problem && <p><b className="text-white">Problem: </b>{p.problem}</p>}
              {p.solution && <p><b className="text-white">Solution: </b>{p.solution}</p>}
              <div><b className="text-white">Implemented features</b><ul className="mt-2 grid gap-1.5 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-cyan">▸</span>{f}</li>)}</ul></div>
              <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-xs">{s}</span>)}</div>
              {p.caveat && <p className="flex gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-amber-200"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{p.caveat}</p>}
            </div>
          )}
          {tab === 'Architecture' && (
            <div><p className="mb-4 text-slate-400">Conceptual layered architecture. Click a layer.</p>
              <div className="flex flex-col items-stretch gap-2">
                {p.layers.map((l, i) => (
                  <div key={l.name} className="flex flex-col items-center gap-2">
                    <button onClick={() => setStep(i)} className={`w-full rounded-xl border px-4 py-3 text-left transition ${step === i ? 'border-cyan bg-cyan/10' : 'border-line glass'}`}>
                      <span className="font-medium text-white">{l.name}</span>{step === i && <span className="mt-1 block text-slate-300">{l.note}</span>}
                    </button>
                    {i < p.layers.length - 1 && <ArrowDown size={14} className="text-slate-500" />}
                  </div>
                ))}
              </div></div>
          )}
          {tab === 'API workflow' && (
            <ol className="space-y-3">{p.flow.map((f, i) => (
              <li key={f.step}><button onClick={() => setStep(i)} className={`flex w-full gap-3 rounded-xl border p-3 text-left ${step === i ? 'border-electric bg-electric/10' : 'border-line'}`}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-electric to-violet text-xs font-semibold text-white">{i + 1}</span>
                <span><b className="text-white">{f.step}</b><span className="block text-slate-400">{f.detail}</span></span></button></li>
            ))}</ol>
          )}
          {tab === 'Database' && (
            <div><p className="mb-4 text-slate-400">Illustrative entity view, not an exact schema dump.</p>
              <div className="flex flex-wrap items-start justify-center gap-4">{p.entities.map((e, i) => (
                <div key={e.name} className="flex items-center gap-4">
                  <div className="min-w-[10rem] overflow-hidden rounded-xl border border-line"><div className="bg-gradient-to-r from-electric to-violet px-3 py-1.5 font-medium text-white">{e.name}</div>
                    <ul className="divide-y divide-line">{e.fields.map((f) => <li key={f} className="px-3 py-1.5 font-mono text-xs">{f}</li>)}</ul></div>
                  {i < p.entities.length - 1 && <span className="text-cyan">1 ──&lt; N</span>}
                </div>))}</div>
              <ul className="mt-4 space-y-1">{p.relations.map((r) => <li key={r}>• {r}</li>)}</ul></div>
          )}
          {tab === 'Implementation' && (<div><b className="text-white">{p.notesTitle}</b><ul className="mt-2 space-y-2">{p.notes.map((n) => <li key={n} className="flex gap-2"><span className="text-cyan">▸</span>{n}</li>)}</ul></div>)}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={p.repo || profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} />{p.repo ? 'View repository' : 'GitHub profile'}</a>
          {p.demo ? <a className="btn-ghost" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Live demo</a> : <span className="btn-ghost cursor-default opacity-60" title="Set demo in src/data/content.ts">Live demo: not deployed yet</span>}
        </div>
        {!p.repo && <p className="mt-3 text-xs text-slate-500">Repository link placeholder: set <code>repo</code> in src/data/content.ts.</p>}
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <Section id="projects" eyebrow="Featured work" title="Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1}>
            <button onClick={() => setOpen(p)} className="glass group relative h-full w-full overflow-hidden rounded-3xl p-7 text-left transition duration-300 hover:-translate-y-1 hover:border-electric/60">
              <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/20 blur-3xl transition group-hover:bg-electric/30" />
              <p className="font-mono text-xs text-cyan">PROJECT 0{i + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{p.tagline}</p>
              <p className="mt-4 text-sm text-slate-300">{p.overview}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-slate-300">{s}</span>)}</div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">Open case study <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  )
}
