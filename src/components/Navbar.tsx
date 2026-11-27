import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

const items = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['certifications', 'Certificates'], ['experience', 'Experience'], ['contact', 'Contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav aria-label="Main" className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5">
        <a href="#top" className="font-display text-lg font-bold tracking-wide text-white">
          Vemuri <span className="grad-text">Renuka.</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {items.map(([id, l]) => <li key={id}><a className="text-slate-300 transition hover:text-white" href={`#${id}`}>{l}</a></li>)}
        </ul>
        <a href={profile.resume} download className="btn-primary hidden !py-1.5 md:inline-flex">Resume</a>
        <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="glass mx-3 mt-2 rounded-2xl p-4 md:hidden">
          {items.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-slate-200 hover:bg-white/10">{l}</a>)}
          <a href={profile.resume} download className="btn-primary mt-2 w-full">Download Resume</a>
        </div>
      )}
    </header>
  )
}
