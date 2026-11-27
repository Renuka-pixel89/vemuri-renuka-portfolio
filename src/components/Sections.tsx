import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Download, ExternalLink, GraduationCap, Github, Linkedin, Code, Mail, MessageCircle, Phone, MapPin } from 'lucide-react'
import { education, internship, profile } from '../data/profile'
import { skillGroups, workflow } from '../data/content'
import { CopyButton, Reveal, Section } from './ui'
import Terminal from './Terminal'

export function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About me">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-4 text-slate-300">
          <p>I hold a B.Tech in Computer Science and Engineering with a CGPA of {profile.cgpa}, graduating in {profile.gradYear}. My focus is Java backend development: building structured Spring Boot applications with REST APIs and relational databases.</p>
          <p>I completed a 6-month Java Development internship at {internship.company}, where I strengthened my Core Java, object-oriented design and debugging skills, and I have built two backend projects, a support ticket platform and an event booking system.</p>
          <p>My goal is to grow into a skilled software engineer who writes clean, maintainable code and solves real problems.</p>
        </Reveal>
        <Reveal delay={0.1}><Terminal /></Reveal>
      </div>
    </Section>
  )
}

export function Skills() {
  const [active, setActive] = useState(0)
  const g = skillGroups[active]
  return (
    <Section id="skills" eyebrow="Toolbox" title="Technical skills">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto lg:flex-col">
          {skillGroups.map((s, i) => (
            <button key={s.title} role="tab" aria-selected={active === i} onClick={() => setActive(i)} className={`flex items-center gap-3 whitespace-nowrap rounded-2xl border px-4 py-3 text-left transition ${active === i ? 'border-electric bg-electric/10 text-white' : 'glass text-slate-300 hover:bg-white/10'}`}><s.icon size={18} className="text-cyan" />{s.title}<span className="ml-auto text-xs text-slate-500">{s.items.length}</span></button>
          ))}
        </div>
        <div role="tabpanel" key={g.title} className="glass grid content-start gap-3 rounded-3xl p-6 sm:grid-cols-2">
          {g.items.map((it, i) => (
            <motion.div key={it} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -3 }} className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-slate-100"><g.icon size={16} className="text-violet" />{it}</motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience & education" title="Where I've learned">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass relative h-full rounded-3xl p-7">
            <Briefcase className="text-cyan" />
            <h3 className="mt-3 text-xl font-semibold text-white">{internship.role}</h3>
            <p className="text-sm text-slate-400">{internship.company} · {internship.period}</p>
            <ul className="mt-5 space-y-3 border-l border-electric/40 pl-5 text-sm text-slate-300">{internship.points.map((p) => <li key={p} className="relative before:absolute before:-left-[26px] before:top-1.5 before:h-2 before:w-2 before:rounded-full before:bg-electric">{p}</li>)}</ul>
            <div className="mt-5 flex flex-wrap gap-2">{internship.skills.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-xs">{s}</span>)}</div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div id="education" className="glass h-full rounded-3xl p-7">
            <GraduationCap className="text-cyan" />
            <h3 className="mt-3 text-xl font-semibold text-white">{education.degree}</h3>
            <p className="text-sm text-slate-400">{education.school} · {education.years}</p>
            <div className="mt-8 inline-block rounded-2xl bg-gradient-to-br from-electric/20 to-violet/20 px-6 py-4"><p className="font-display text-4xl font-bold text-white">{education.cgpa}</p><p className="text-xs uppercase tracking-wider text-slate-400">CGPA</p></div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Mindset() {
  const [i, setI] = useState(0)
  return (
    <Section id="mindset" eyebrow="How I work" title="Engineering mindset">
      <div className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Workflow steps">
          {workflow.map((w, k) => (
            <div key={w.t} className="flex items-center gap-2">
              <button role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${i === k ? 'bg-gradient-to-r from-electric to-violet text-white' : 'border border-line text-slate-300 hover:bg-white/10'}`}><span className="font-mono text-xs opacity-70">0{k + 1}</span>{w.t}</button>
              {k < workflow.length - 1 && <span aria-hidden className="text-slate-600">→</span>}
            </div>
          ))}
        </div>
        <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-lg text-slate-200" aria-live="polite">{workflow[i].d}</motion.p>
      </div>
    </Section>
  )
}

type Gh = { public_repos: number; followers: number } | null
export function Profiles() {
  const [gh, setGh] = useState<Gh>(null)
  useEffect(() => {
    const c = new AbortController()
    fetch(`https://api.github.com/users/${profile.githubUser}`, { signal: c.signal }).then((r) => (r.ok ? r.json() : null)).then((d) => d && setGh({ public_repos: d.public_repos, followers: d.followers })).catch(() => {})
    return () => c.abort()
  }, [])
  const cards = [
  {
    n: 'GitHub',
    i: Github,
    u: profile.github,
    d: gh
      ? `${gh.public_repos} public repositories · ${gh.followers} followers`
      : 'Code and project repositories',
  },
  {
    n: 'LinkedIn',
    i: Linkedin,
    u: profile.linkedin,
    d: 'Professional profile and experience',
  },
]
  return (
    <Section id="profiles" eyebrow="Find me online" title="Coding profiles">
      <div className="grid gap-5 sm:grid-cols-3">
        {cards.map((c, k) => (
          <Reveal key={c.n} delay={k * 0.08}>
            {c.u ? (
              <a href={c.u} target="_blank" rel="noopener noreferrer" className="glass block h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-electric/60"><c.i className="text-cyan" /><h3 className="mt-3 flex items-center gap-2 font-semibold text-white">{c.n}<ExternalLink size={14} /></h3><p className="mt-1 text-sm text-slate-400">{c.d}</p></a>
            ) : (
              <div className="glass h-full rounded-2xl p-6 opacity-60"><c.i className="text-slate-400" /><h3 className="mt-3 font-semibold text-white">{c.n}</h3><p className="mt-1 text-sm text-slate-400">{c.d}</p><p className="mt-2 text-xs text-slate-500">Set <code>leetcode</code> in src/data/profile.ts</p></div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Let's talk">
      <Reveal>
        <div className="glass rounded-3xl p-7 sm:p-10">
          <p className="max-w-xl text-slate-300">I'm open to Java backend and software engineering opportunities. Reach out any way you prefer.</p>
          <div className="mt-6 grid gap-3 text-slate-200 sm:grid-cols-2">
            <p className="flex items-center gap-3"><Phone size={18} className="text-cyan" />{profile.phoneDisplay}</p>
            <p className="flex items-center gap-3 break-all"><Mail size={18} className="text-cyan" />{profile.email}</p>
            <p className="flex items-center gap-3"><MapPin size={18} className="text-cyan" />Andhra Pradesh, India</p>
          </div>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <a className="btn-primary" href={`tel:${profile.phoneTel}`}><Phone size={16} />Call me</a>
            <a className="btn-ghost" href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
            <a className="btn-ghost" href={`mailto:${profile.email}`}><Mail size={16} />Email me</a>
            <CopyButton text={profile.email} />
            <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} />LinkedIn</a>
            <a className="btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
            <a className="btn-ghost" href={profile.resume} download><Download size={16} />Resume</a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

export const Footer = () => (
  <footer className="border-t border-line py-8 text-center text-sm text-slate-500">
    @2026 Vemuri Renuka
  </footer>
);