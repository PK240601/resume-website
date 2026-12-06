import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data'
import { Chip, Reveal, Section } from './ui'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Section id="experience" index="02" kicker="Experience" title="Where I work.">
      <div ref={ref} className="relative pl-10 sm:pl-14">
        <div aria-hidden="true" className="absolute left-[15px] top-2 bottom-2 w-px bg-line sm:left-[23px]" />
        <motion.div aria-hidden="true" style={{ scaleY }} className="absolute left-[15px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2 sm:left-[23px]" />

        {experience.map((job) => (
          <Reveal key={job.title} className="relative">
            <span className="absolute -left-10 top-1 grid h-8 w-8 place-items-center rounded-full border border-line bg-bg text-accent sm:-left-14 sm:h-12 sm:w-12">
              <Briefcase size={16} />
            </span>
            <div className="group rounded-3xl border border-line bg-surface/50 p-6 backdrop-blur transition duration-500 hover:border-accent/40 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{job.title}</h3>
                  <p className="mt-1 text-muted">{job.org}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 font-mono text-xs text-ok">
                  <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                  {job.when}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {job.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                    className="flex gap-3 text-ink/85 leading-relaxed"
                  >
                    <span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                    {p}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((t) => <Chip key={t}>{t}</Chip>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
