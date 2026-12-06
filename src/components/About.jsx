import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { education, profile, stats } from '../data'
import { GraduationCap } from 'lucide-react'
import { Reveal, Section } from './ui'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}

function ScrollText({ text }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  if (reduce) return <p className="font-display text-2xl leading-snug tracking-tight sm:text-4xl">{text}</p>
  return (
    <p ref={ref} className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-4xl">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Counter({ to, plain }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce || plain) { ref.current.textContent = String(to); return }
    const c = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)) },
    })
    return () => c.stop()
  }, [inView, to, reduce, plain])
  return <span ref={ref}>{plain ? to : 0}</span>
}

export default function About() {
  return (
    <Section id="about" index="01" kicker="About" title={<>LLMs, but <span className="text-gradient">in production.</span></>}>
      <div className="max-w-4xl">
        <ScrollText text={profile.summary} />
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-6 sm:p-8">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
              <Counter to={s.value} plain={s.plain} />
            </dd>
            <p aria-hidden="true" className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mt-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface/50 p-6 backdrop-blur sm:flex-row sm:items-center sm:p-8">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
            <GraduationCap size={22} />
          </span>
          <div className="flex-1">
            <h3 className="font-semibold">{education.degree}</h3>
            <p className="text-sm text-muted">{education.school}</p>
          </div>
          <div className="flex gap-2 font-mono text-xs">
            <span className="rounded-full border border-line px-3 py-1">{education.year}</span>
            <span className="rounded-full border border-line px-3 py-1">{education.grade}</span>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
