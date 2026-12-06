import { motion } from 'framer-motion'
import { Award, BadgeCheck, Loader } from 'lucide-react'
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

function Mark({ name, big }) {
  const iss = issuer[name]
  return (
    <span
      className={`grid place-items-center rounded-xl px-2 font-mono font-bold text-white shadow-lg ${big ? 'h-16 min-w-16 rounded-2xl text-lg' : 'h-11 min-w-11 text-xs'}`}
      style={{ background: iss.color, boxShadow: `0 10px 30px -10px ${iss.color}` }}
      aria-hidden="true"
    >
      {iss.mark}
    </span>
  )
}

// Spinning gradient border used for the featured (and any in-progress) cert.
function GlowBorder() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-[spin_6s_linear_infinite]"
      style={{ background: 'conic-gradient(from 0deg, transparent 0 55%, #d97757 72%, var(--accent) 84%, var(--accent-2) 94%, transparent)' }}
    />
  )
}

function Featured({ c }) {
  return (
    <motion.li variants={item} whileHover={{ y: -4 }} className="group relative isolate overflow-hidden rounded-3xl p-px sm:col-span-2 lg:row-span-2">
      <GlowBorder />
      <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface p-7 sm:p-9">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d97757]/20 blur-3xl" />
        <div className="relative flex items-start justify-between gap-4">
          <Mark name={c.issuer} big />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d97757]/40 bg-[#d97757]/10 px-3 py-1 font-mono text-[0.7rem] text-[#d97757]">
            <Award size={13} /> Newest · {c.level}
          </span>
        </div>
        <div className="relative">
          <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{c.name}</h3>
          <p className="mt-3 max-w-md text-muted">
            Anthropic&apos;s professional-level certification for designing and shipping production systems on Claude.
          </p>
          <p className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-ok">
            <BadgeCheck size={14} /> certified · {c.issuer}
          </p>
        </div>
      </div>
    </motion.li>
  )
}

export default function Certifications() {
  const done = certifications.filter((c) => c.done).length
  const pending = certifications.length - done
  return (
    <Section
      id="certifications"
      index="05"
      kicker="Certifications"
      title={<>{done} certified, <span className="text-muted">{pending ? `${pending} in progress.` : 'including Architect.'}</span></>}
    >
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {certifications.map((c) => {
          if (c.featured) return <Featured key={c.name} c={c} />
          return (
            <motion.li
              key={c.name}
              variants={item}
              whileHover={{ y: -4 }}
              className={`group relative isolate overflow-hidden rounded-3xl ${c.done ? 'border border-line transition-colors hover:border-ink/20' : 'p-px'}`}
            >
              {!c.done && <GlowBorder />}
              <div className={`flex h-full flex-col gap-5 p-6 ${c.done ? 'bg-surface/50 backdrop-blur' : 'rounded-[calc(1.5rem-1px)] bg-surface'}`}>
                <div className="flex items-center justify-between">
                  <Mark name={c.issuer} />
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
