import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { projects } from '../data'
import { useFinePointer } from '../hooks'
import { Chip, Reveal, Section } from './ui'

const hues = {
  violet: { a: '#8b5cf6', b: '#ec4899' },
  cyan: { a: '#06b6d4', b: '#6366f1' },
}

function Flow({ steps, hue }) {
  return (
    <ol className="flex flex-wrap items-center gap-1.5" aria-label="Pipeline">
      {steps.map((s, i) => (
        <motion.li
          key={s}
          className="flex items-center gap-1.5"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + i * 0.12, type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span
            className="rounded-lg border px-2.5 py-1 font-mono text-[0.7rem]"
            style={{ borderColor: `${hues[hue].a}55`, background: `${hues[hue].a}14` }}
          >
            {s}
          </span>
          {i < steps.length - 1 && <ChevronRight size={12} className="text-muted" aria-hidden="true" />}
        </motion.li>
      ))}
    </ol>
  )
}

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })
  const px = useTransform(mx, (v) => `${v * 100}%`)
  const py = useTransform(my, (v) => `${v * 100}%`)
  const spot = useMotionTemplate`radial-gradient(420px circle at ${px} ${py}, ${hues[p.hue].a}26, transparent 60%)`
  const tilt = fine && !reduce

  const onMove = (e) => {
    if (!tilt) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { mx.set(0.5); my.set(0.5) }

  return (
    <Reveal delay={i * 0.12} className="h-full [perspective:1200px]">
      <motion.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/60 p-7 backdrop-blur transition-colors duration-500 hover:border-transparent sm:p-9"
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spot }} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ padding: 1, background: `linear-gradient(135deg, ${hues[p.hue].a}, transparent 40%, transparent 60%, ${hues[p.hue].b})`, WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
        />

        <div className="relative" style={{ transform: tilt ? 'translateZ(40px)' : undefined }}>
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-xs text-muted">0{i + 1}</span>
            <span
              aria-hidden="true"
              className="h-14 w-14 rounded-2xl opacity-90 blur-[1px]"
              style={{ background: `conic-gradient(from 200deg, ${hues[p.hue].a}, ${hues[p.hue].b}, ${hues[p.hue].a})` }}
            />
          </div>
          <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{p.blurb}</p>
        </div>

        <div className="relative mt-7" style={{ transform: tilt ? 'translateZ(25px)' : undefined }}>
          <Flow steps={p.flow} hue={p.hue} />
        </div>

        <ul className="relative mt-7 space-y-2 text-[0.95rem] text-ink/80">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: hues[p.hue].a }} />
              {pt}
            </li>
          ))}
        </ul>

        <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => <Chip key={s}>{s}</Chip>)}
          </div>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink/40 hover:bg-ink hover:text-bg"
          >
            View on GitHub
            <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only">: {p.name}</span>
          </a>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects" index="03" kicker="Selected work" title={<>Things I&apos;ve <span className="text-gradient">built.</span></>}>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
      </div>
    </Section>
  )
}
