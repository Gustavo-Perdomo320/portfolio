import { motion } from 'framer-motion'
import { ArrowDown, FileText, Github, Linkedin, Mail } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      {/* Fondo con gradiente radial */}
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(52,211,153,0.07),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_80%,rgba(99,102,241,0.05),transparent)]" />

      {/* Grid decorativo sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:60px_60px] opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.p
          {...fadeUp(0.1)}
          className="font-mono text-emerald-400 text-sm tracking-[0.2em] uppercase mb-5"
        >
          Hola, soy
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-6xl sm:text-7xl md:text-8xl font-extrabold leading-none mb-5 tracking-tight"
        >
          <span className="bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Gustavo
          </span>
          <br />
          <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
            Perdomo
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-xl md:text-2xl text-zinc-400 font-light mb-4"
        >
          Desarrollador de Software Junior
        </motion.p>

        <motion.p
          {...fadeUp(0.4)}
          className="text-zinc-500 max-w-lg mx-auto text-base mb-10 leading-relaxed"
        >
          Tecnólogo en Desarrollo de Software y estudiante de Ingeniería de Software.
          Construyo aplicaciones web y automatizaciones para resolver problemas reales.
        </motion.p>

        <motion.div
          {...fadeUp(0.5)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#proyectos"
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30"
          >
            Ver Proyectos
          </a>
          <a
            href="#contacto"
            className="w-full sm:w-auto px-8 py-3.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 font-medium rounded-xl transition-all duration-200"
          >
            Contactar
          </a>
          <a
            href="/Hoja-de-vida-Gustavo-Perdomo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 font-medium rounded-xl transition-all duration-200"
          >
            <FileText size={16} />
            Hoja de vida
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.6)}
          className="flex items-center justify-center gap-5 mt-8"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=guanper123@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 hover:text-emerald-400 transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://github.com/Gustavo-Perdomo320"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 hover:text-emerald-400 transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/gustavo-perdomo-80b36b413/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 hover:text-emerald-400 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} className="text-zinc-700" />
        </motion.div>
      </motion.div>
    </section>
  )
}
