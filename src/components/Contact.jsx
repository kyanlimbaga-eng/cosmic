import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { site } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${subject}&body=${body}`, '_blank', 'noopener,noreferrer')
  }

  const contactCards = [
    {
      icon: Mail,
      label: 'Email',
      value: site.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`,
      external: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: `github.com/${site.githubUsername}`,
      href: site.github,
      external: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/christian-george-limbaga-88164042b',
      href: site.linkedin,
      external: true,
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16 border-t border-slate-200/60 py-20 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 / Contact"
          title="Let's Talk"
          description="Interested in working together or discussing an internship opportunity? I would love to hear from you."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-center gap-4">
              {contactCards.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-blue-600/10 to-violet-500/10 transition-all duration-300 group-hover:from-blue-600 group-hover:to-violet-500 group-hover:text-white">
                    <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400 group-hover:text-white" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">{label}</p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{value}</p>
                  </div>
                </a>
              ))}

              <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-white">{site.availability}.</span>{' '}
                I usually respond within a day or two.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-card transition-colors duration-300 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-y rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500"
                    placeholder="Tell me about the opportunity you have in mind..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:brightness-110 active:scale-95 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  The form opens Gmail with the message pre-filled — no backend required.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
