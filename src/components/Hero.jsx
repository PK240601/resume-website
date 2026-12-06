import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, BadgeCheck, Check, Copy, MapPin } from 'lucide-react'
import { profile } from '../data'
import { useCopy } from '../hooks'
import { GitHubIcon, LinkedInIcon, ease } from './ui'

function RotatingWord({ words }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [words.length, reduce])
  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.55, ease }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap font-medium"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const trace = [
  { t: 'cmd', s: 'agent run "best chunk size for technical PDFs?"' },
  { t: 'info', s: 'plan → 3 search queries' },
  { t: 'tool', s: 'tool_use web_search("RAG chunking long docs")' },
  { t: 'ok', s: '6 sources · 2.1s' },
  { t: 'tool', s: 'tool_use read([src_2, src_5])' },
  { t: 'ok', s: '14 passages extracted' },
  { t: 'tool', s: 'write_summary(cite=True, format="json")' },
  { t: 'ok', s: 'done · 4 citations · schema valid' },
]
const styles = {
  cmd: ['$', 'text-ink'],
  info: ['●', 'text-muted'],
  tool: ['→', 'text-accent'],
  ok: ['✓', 'text-ok'],
}

function AgentTrace() {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? trace.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setN((v) => (v >= trace.length + 3 ? 0 : v + 1)), n === 0 ? 900 : 650)
    return () => clearTimeout(t)
  }, [n, reduce])
  const shown = trace.slice(0, Math.min(n, trace.length))
  return (
    <div className="glass relative w-full overflow-hidden rounded-2xl border border-line shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[0.7rem] text-muted">research-agent — zsh</span>
      </div>
      <div className="h-[244px] space-y-1.5 p-4 font-mono text-[0.76rem] leading-relaxed sm:text-[0.8rem]" aria-label="Example agent trace" role="img">
        {shown.map((l, i) => (
          <motion.div
            key={`${i}-${l.s}`}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex gap-2.5"
          >
            <span className={`${styles[l.t][1]} w-3 shrink-0`}>{styles[l.t][0]}</span>
            <span className={l.t === 'cmd' ? 'text-ink' : 'text-ink/75'}>{l.s}</span>
          </motion.div>
        ))}
        <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-accent" />
      </div>
    </div>
  )
}

export default function Hero() {
  const { copied, copy } = useCopy()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])
  const words = profile.name.split(' ')

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <motion.div style={{ y, opacity }} className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/50 py-1.5 pl-2.5 pr-4 text-xs text-ink/80 backdrop-blur transition hover:border-ok/40"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            {profile.status}
          </motion.a>

          <h1 className="mt-7 font-display text-[clamp(3.2rem,9vw,7.2rem)] font-bold leading-[0.92] tracking-[-0.045em]">
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={`inline-block ${i === 0 ? '' : 'text-ink/45'}`}
                  initial={{ y: '110%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1, ease, delay: 0.25 + i * 0.09 }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && ' '}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.65 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {profile.role} at <span className="text-ink">{profile.company}</span>, building{' '}
            <RotatingWord words={profile.rotating} /> with LLM APIs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              See my work
              <ArrowDown size={15} className="transition group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => copy(profile.email)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-5 py-3 text-sm font-medium backdrop-blur transition hover:border-accent/50"
            >
              {copied ? <Check size={15} className="text-ok" /> : <Copy size={15} />}
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-ink/5 hover:text-ink">
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-ink/5 hover:text-ink">
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted"
          >
            <span className="flex items-center gap-1.5"><MapPin size={13} /> {profile.location}</span>
            <a href="#certifications" className="flex items-center gap-1.5 text-[#d97757] transition hover:underline underline-offset-4">
              <BadgeCheck size={13} /> {profile.credential}
            </a>
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.5 }}
          style={{ transformPerspective: 1200 }}
          className="relative"
        >
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-accent/25 via-transparent to-accent-2/25 blur-2xl" />
          <AgentTrace />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="no-print absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-muted"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}
