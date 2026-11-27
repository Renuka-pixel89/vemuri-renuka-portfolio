// import { useEffect, useRef, useState } from 'react'
// import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
// import { Download, Github, Linkedin } from 'lucide-react'
// import { profile } from '../data/profile'
// import { useFancyMotion } from '../hooks/useMotion'

// function Typing({ words }: { words: string[] }) {
//   const [i, setI] = useState(0); const [n, setN] = useState(0); const [del, setDel] = useState(false)
//   useEffect(() => {
//     const w = words[i]
//     const id = setTimeout(() => {
//       if (!del && n < w.length) setN(n + 1)
//       else if (!del) setDel(true)
//       else if (n > 0) setN(n - 1)
//       else { setDel(false); setI((i + 1) % words.length) }
//     }, !del && n === w.length ? 1300 : del ? 35 : 70)
//     return () => clearTimeout(id)
//   }, [n, del, i, words])
//   return <span className="font-mono text-cyan" aria-label={words.join(', ')}>{words[i].slice(0, n)}<span className="animate-pulse">▍</span></span>
// }

// function TiltPortrait() {
//   const fancy = useFancyMotion(); const ref = useRef<HTMLDivElement>(null)
//   const mx = useMotionValue(0), my = useMotionValue(0)
//   const sx = useSpring(mx, { stiffness: 120, damping: 18 }), sy = useSpring(my, { stiffness: 120, damping: 18 })
//   const rotY = useTransform(sx, [-.5, .5], [-12, 12]), rotX = useTransform(sy, [-.5, .5], [10, -10])
//   const bgX = useTransform(sx, [-.5, .5], [-18, 18]), bgY = useTransform(sy, [-.5, .5], [-18, 18])
//   const fgX = useTransform(sx, [-.5, .5], [10, -10])
//   const move = (e: React.MouseEvent) => {
//     if (!fancy || !ref.current) return
//     const r = ref.current.getBoundingClientRect()
//     mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5)
//   }
//   const leave = () => { mx.set(0); my.set(0) }
//   return (
//     <div ref={ref} onMouseMove={move} onMouseLeave={leave} className="relative mx-auto aspect-square w-[min(78vw,26rem)]" style={{ perspective: 1000 }}>
//       <motion.div style={fancy ? { x: bgX, y: bgY } : undefined} className="absolute -inset-6 rounded-full bg-gradient-to-tr from-electric/40 via-violet/30 to-cyan/30 blur-3xl" />
//       <motion.div style={fancy ? { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' } : undefined} className="relative h-full w-full">
//         <div className="absolute inset-0 rounded-full p-[3px]" style={{ background: 'conic-gradient(from 200deg, #4f7cff, #8b5cf6, #22d3ee, #4f7cff)', transform: 'translateZ(10px)' }}>
//           <div className="h-full w-full rounded-full bg-ink p-2">
//             <img src={profile.portrait} alt="Portrait of Renuka Vemuri" width={900} height={1080} className="h-full w-full rounded-full object-cover object-[50%_18%]" fetchPriority="high" />
//           </div>
//         </div>
//         <div className="pointer-events-none absolute inset-0 rounded-full" style={{ transform: 'translateZ(40px)', background: 'linear-gradient(135deg, rgba(255,255,255,.18), transparent 35%, transparent 70%, rgba(79,124,255,.18))' }} />
//         <motion.div style={fancy ? { x: fgX, transform: 'translateZ(70px)' } : undefined} className="glass absolute -bottom-2 -left-2 rounded-2xl px-4 py-2 text-center">
//           <p className="font-display text-2xl font-semibold text-white">9.5<span className="text-sm text-slate-400">/10</span></p><p className="text-[11px] uppercase tracking-wider text-slate-400">CGPA</p>
//         </motion.div>
//       </motion.div>
//     </div>
//   )
// }

// const dots = [[8, 18, 6, 0], [22, 70, 4, 1.2], [60, 10, 5, 2], [80, 55, 7, 0.6], [92, 25, 4, 1.8], [45, 88, 5, 2.4], [12, 90, 4, 3], [70, 85, 6, 1]]

// export default function Hero() {
//   return (
//     <section id="top" className="relative overflow-hidden px-5 pb-16 pt-32 sm:pt-36">
//       <div aria-hidden className="absolute inset-0">{dots.map(([x, y, s, d], k) => <span key={k} className="particle" style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2, animationDelay: `${d}s` }} />)}</div>
//       <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
//         <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="order-2 lg:order-1">
//           <p className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-slate-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> {profile.gradYear} Graduate · CGPA {profile.cgpa}</p>
//           <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">Building Reliable <span className="grad-text">Backend Systems</span> with Java.</h1>
//           <p className="mt-5 text-lg text-cyan">{profile.title}</p>
//           <p className="mt-2 h-7 text-lg"><Typing words={profile.roles} /></p>
//           <p className="mt-5 max-w-xl text-slate-400">I'm Vemuri Renuka, a Computer Science graduate passionate about Java backend development, scalable application design and solving real-world engineering problems.</p>
//           <div className="mt-8 flex flex-wrap gap-3">
//             <a href="#projects" className="btn-primary">View My Projects</a>
//             <a href={profile.resume} download className="btn-ghost"><Download size={16} />Download Resume</a>
//           </div>
//           <div className="mt-6 flex gap-3">
//             <a className="btn-ghost !p-3" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
//             <a className="btn-ghost !p-3" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
//           </div>
//         </motion.div>
//         <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="order-1 lg:order-2"><TiltPortrait /></motion.div>
//       </div>
//     </section>
//   )
// }




import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Download, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
import { useFancyMotion } from '../hooks/useMotion'

function Typing({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const w = words[i]
    const id = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1)
      else if (!del) setDel(true)
      else if (n > 0) setN(n - 1)
      else {
        setDel(false)
        setI((i + 1) % words.length)
      }
    }, !del && n === w.length ? 1300 : del ? 35 : 70)

    return () => clearTimeout(id)
  }, [n, del, i, words])

  return (
    <span className="font-mono text-cyan" aria-label={words.join(', ')}>
      {words[i].slice(0, n)}
      <span className="animate-pulse">▍</span>
    </span>
  )
}

function TiltPortrait() {
  const fancy = useFancyMotion()
  const ref = useRef<HTMLDivElement>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const sx = useSpring(mx, { stiffness: 120, damping: 18 })
  const sy = useSpring(my, { stiffness: 120, damping: 18 })

  const rotY = useTransform(sx, [-.5, .5], [-12, 12])
  const rotX = useTransform(sy, [-.5, .5], [10, -10])
  const bgX = useTransform(sx, [-.5, .5], [-18, 18])
  const bgY = useTransform(sy, [-.5, .5], [-18, 18])

  const move = (e: React.MouseEvent) => {
    if (!fancy || !ref.current) return

    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - .5)
    my.set((e.clientY - r.top) / r.height - .5)
  }

  const leave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className="relative mx-auto aspect-square w-[min(78vw,26rem)]"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={fancy ? { x: bgX, y: bgY } : undefined}
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-electric/40 via-violet/30 to-cyan/30 blur-3xl"
      />

      <motion.div
        style={
          fancy
            ? {
                rotateX: rotX,
                rotateY: rotY,
                transformStyle: 'preserve-3d'
              }
            : undefined
        }
        className="relative h-full w-full"
      >
        <div
          className="absolute inset-0 rounded-full p-[3px]"
          style={{
            background:
              'conic-gradient(from 200deg, #4f7cff, #8b5cf6, #22d3ee, #4f7cff)',
            transform: 'translateZ(10px)'
          }}
        >
          <div className="h-full w-full rounded-full bg-ink p-2">
            <img
              src={profile.portrait}
              alt="Portrait of Vemuri Renuka"
              width={900}
              height={1080}
              className="h-full w-full rounded-full object-cover object-[50%_18%]"
              fetchPriority="high"
            />
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            transform: 'translateZ(40px)',
            background:
              'linear-gradient(135deg, rgba(255,255,255,.18), transparent 35%, transparent 70%, rgba(79,124,255,.18))'
          }}
        />
      </motion.div>
    </div>
  )
}

const dots = [
  [8, 18, 6, 0],
  [22, 70, 4, 1.2],
  [60, 10, 5, 2],
  [80, 55, 7, 0.6],
  [92, 25, 4, 1.8],
  [45, 88, 5, 2.4],
  [12, 90, 4, 3],
  [70, 85, 6, 1]
]

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-32 sm:pt-36"
    >
      <div aria-hidden className="absolute inset-0">
        {dots.map(([x, y, s, d], k) => (
          <span
            key={k}
            className="particle"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: s * 2,
              height: s * 2,
              animationDelay: `${d}s`
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.gradYear} Graduate
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Building Reliable{' '}
            <span className="grad-text">Backend Systems</span> with Java.
          </h1>

          <p className="mt-5 text-lg text-cyan">{profile.title}</p>

          <p className="mt-2 h-7 text-lg">
            <Typing words={profile.roles} />
          </p>

          <p className="mt-5 max-w-xl text-slate-400">
            I'm Vemuri Renuka, a Computer Science graduate passionate about
            Java backend development, scalable application design and solving
            real-world engineering problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
            </a>

            <a href={profile.resume} download className="btn-ghost">
              <Download size={16} />
              Download Resume
            </a>
          </div>

          <div className="mt-6 flex gap-3">
            <a
              className="btn-ghost !p-3"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>

            <a
              className="btn-ghost !p-3"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <TiltPortrait />
        </motion.div>
      </div>
    </section>
  )
}
