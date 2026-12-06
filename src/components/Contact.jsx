import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data'
import { useCopy } from '../hooks'
import { GitHubIcon, LinkedInIcon, Reveal } from './ui'

export default function Contact() {
  const { copied, copy } = useCopy()
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/60 p-8 backdrop-blur sm:p-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-2/20 blur-3xl" />

          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">06</span> — Contact
          </p>
          <h2 id="contact-title" className="relative mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.035em] sm:text-7xl">
            Let&apos;s build something <span className="text-gradient">agentic.</span>
          </h2>
          <p className="relative mt-6 max-w-xl text-lg text-muted">
            Open to roles in LLM engineering and agentic AI. The fastest way to reach me is email.
          </p>

          <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-base font-medium text-bg"
            >
              <Mail size={18} />
              {profile.email}
            </motion.a>
            <button
              type="button"
              onClick={() => copy(profile.email)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-4 text-sm font-medium transition hover:border-accent/50"
            >
              {copied ? <Check size={16} className="text-ok" /> : <Copy size={16} />}
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          <div className="relative mt-12 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {[
              { href: profile.linkedin, label: 'LinkedIn', handle: 'sonal-sabu-thattil', Icon: LinkedInIcon },
              { href: profile.github, label: 'GitHub', handle: 'PK240601', Icon: GitHubIcon },
            ].map(({ href, label, handle, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-line p-5 transition hover:border-accent/40 hover:bg-bg/40"
              >
                <span className="flex items-center gap-4">
                  <Icon className="h-6 w-6" />
                  <span>
                    <span className="block font-medium">{label}</span>
                    <span className="block font-mono text-xs text-muted">{handle}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
