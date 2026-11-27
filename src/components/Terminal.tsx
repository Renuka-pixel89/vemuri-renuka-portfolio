import { useRef, useState } from 'react'
import { profile } from '../data/profile'

const out: Record<string, string[]> = {
  help: ['Commands: about, skills, projects, education, contact, clear'],
  about: [`${profile.name}: Java Backend Developer, CGPA ${profile.cgpa}, ${profile.gradYear} graduate.`],
  skills: ['Java, SQL | Spring Boot, REST APIs | MySQL | React, JavaScript | Git, GitHub, Maven, Postman, IntelliJ IDEA'],
  projects: ['1. HelpDeskAI / SupportIQ', '2. Event Ticket Booking System'],
  education: ['B.Tech CSE, Chalapathi Institute of Engineering and Technology, 2022-2026'],
  contact: [profile.email, profile.phoneDisplay],
}

export default function Terminal() {
  const [lines, setLines] = useState<string[]>(['Welcome. Type "help" to begin.'])
  const [v, setV] = useState(''); const box = useRef<HTMLDivElement>(null)
  const run = (e: React.FormEvent) => {
    e.preventDefault(); const c = v.trim().toLowerCase(); setV('')
    if (c === 'clear') return setLines([])
    setLines((l) => [...l, `$ ${c}`, ...(out[c] ?? [`command not found: ${c || '(empty)'}. Try "help".`])])
    setTimeout(() => box.current?.scrollTo({ top: 9999 }), 0)
  }
  return (
    <div className="glass overflow-hidden rounded-2xl font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2"><span className="h-3 w-3 rounded-full bg-red-400/80" /><span className="h-3 w-3 rounded-full bg-yellow-400/80" /><span className="h-3 w-3 rounded-full bg-green-400/80" /><span className="ml-2 text-xs text-slate-500">renuka@portfolio ~</span></div>
      <div ref={box} className="h-48 overflow-y-auto p-4 text-slate-300" aria-live="polite">{lines.map((l, i) => <p key={i} className={l.startsWith('$') ? 'text-cyan' : ''}>{l}</p>)}</div>
      <form onSubmit={run} className="flex gap-2 border-t border-line px-4 py-2"><span className="text-cyan">$</span><input value={v} onChange={(e) => setV(e.target.value)} aria-label="Terminal command" className="flex-1 bg-transparent outline-none" placeholder="help" autoComplete="off" /></form>
    </div>
  )
}
