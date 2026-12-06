import { motion } from 'framer-motion'
import { BadgeCheck, Loader } from 'lucide-react'
import { certifications } from '../data'
import { Section } from './ui'

const issuer = {
  Anthropic: { color: '#d97757', mark: 'A' },
  AWS: { color: '#ff9900', mark: 'aws' },
  Microsoft: { color: '#0078d4', mark: 'MS' },
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Certifications() {
  const done = certifications.filter((c) => c.done).length
  return (
    <Section
      id="certifications"
      index="05"
      kicker="Certifications"
      title={<>{done} certified, <span className="text-muted">1 in progress.</span></>}
    >
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {certifications.map((c) => {
          const iss = issuer[c.issuer]
          return (
            <motion.li
              key={c.name}
              variants={item}
              whileHover={{ y: -4 }}
              className={`group relative isolate overflow-hidden rounded-3xl ${c.done ? 'border border-line transition-colors hover:border-ink/20' : 'p-px'}`}
            >
              {!c.done && (
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-[spin_5s_linear_infinite]"
                  style={{ background: 'conic-gradient(from 0deg, transparent 0 60%, var(--accent) 80%, var(--accent-2) 92%, transparent)' }}
                />
              )}
              <div className={`flex h-full flex-col gap-5 p-6 ${c.done ? 'bg-surface/50 backdrop-blur' : 'rounded-[calc(1.5rem-1px)] bg-surface'}`}>
              <div className="flex items-center justify-between">
                <span
                  className="grid h-11 min-w-11 place-items-center rounded-xl px-2 font-mono text-xs font-bold text-white shadow-lg"
                  style={{ background: iss.color, boxShadow: `0 10px 30px -10px ${iss.color}` }}
                  aria-hidden="true"
                >
                  {iss.mark}
                </span>
                {c.done ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-ok">
                    <BadgeCheck size={14} /> certified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-accent">
                    <Loader size={14} className="motion-safe:animate-spin [animation-duration:3s]" /> in progress
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-medium leading-snug">{c.name}</h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {c.issuer}{c.code ? ` · ${c.code}` : ''}
                </p>
              </div>
              </div>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}
