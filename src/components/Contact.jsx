import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Send, FileText } from 'lucide-react'

const GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=guanper123@gmail.com'

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Gustavo-Perdomo320',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gustavo-perdomo-80b36b413/',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: GMAIL,
    icon: Mail,
  },
  {
    label: 'Hoja de vida (PDF)',
    href: '/Hoja-de-vida-Gustavo-Perdomo.pdf',
    icon: FileText,
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="py-28 px-6 bg-zinc-900/40">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-mono text-emerald-400 text-sm tracking-widest uppercase mb-3">
            Hablemos
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-5">
            Contacto
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
            Estoy disponible para proyectos freelance, oportunidades laborales o simplemente
            para conectar. No dudes en escribirme.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 text-center"
        >
          {/* Email principal */}
          <div className="mb-8">
            <p className="text-zinc-500 text-sm mb-3">Escríbeme directamente a</p>
            <a
              href={GMAIL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl md:text-3xl font-bold text-zinc-100 hover:text-emerald-400 transition-colors duration-200 break-all"
            >
              guanper123@gmail.com
            </a>
          </div>

          {/* Botón CTA */}
          <a
            href={GMAIL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30 mb-10"
          >
            <Send size={16} />
            Enviar mensaje
          </a>

          {/* Divisor */}
          <div className="border-t border-zinc-800 pt-8">
            <p className="text-zinc-600 text-sm mb-5">También puedes encontrarme en</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 border border-zinc-700/50 hover:border-zinc-600 rounded-xl text-sm font-medium transition-all duration-200"
                >
                  <s.icon size={16} />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
