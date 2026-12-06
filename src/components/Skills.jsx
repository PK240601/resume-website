import { motion } from 'framer-motion'
import { Cloud, Code2, Sparkles, Wrench } from 'lucide-react'
import { skills } from '../data'
import { Reveal, Section } from './ui'

const icons = { sparkles: Sparkles, cloud: Cloud, code: Code2, wrench: Wrench }
const spans = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-1']

export default function Skills() {
  const all = skills.flatMap((s) => s.items)
  return (
    <Section id="skills" index="04" kicker="Toolkit" title="What I work with.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.group} delay={i * 0.08} className={spans[i]}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group h-full rounded-3xl border border-line bg-surface/50 p-6 backdrop-blur transition-colors hover:border-accent/40 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent transition group-hover:scale-110">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-medium">{s.group}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-xl border border-line bg-bg/60 px-3 py-1.5 text-sm transition hover:border-accent/50 hover:text-accent">
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          )
        })}
      </div>

      <div aria-hidden="true" className="marquee mt-14 overflow-hidden">
        <div className="marquee-track flex w-max gap-10 font-display text-4xl font-semibold tracking-tight text-ink/15 sm:text-6xl">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {s}
              <span className="text-accent/40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
