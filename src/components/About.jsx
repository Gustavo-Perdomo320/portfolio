import { motion } from 'framer-motion'
import { GraduationCap, Code2, Layers, Zap } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Formación',
    desc: 'Tecnólogo en Desarrollo de Software (2026) y estudiante de Ingeniería de Software, Universidad Surcolombiana.',
  },
  {
    icon: Code2,
    title: 'Tecnologías',
    desc: 'He trabajado con JavaScript, React, Python, Flask, PHP, MySQL y Firebase en mis proyectos.',
  },
  {
    icon: Layers,
    title: 'Proyectos reales',
    desc: 'Automatizaciones y sistemas para negocios de Neiva, trabajando directamente con el cliente.',
  },
  {
    icon: Zap,
    title: 'Aprendizaje',
    desc: 'Aprendo rápido, trabajo bien en equipo y uso herramientas de inteligencia artificial.',
  },
]

export default function About() {
  return (
    <section id="sobre-mi" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-emerald-400 text-sm tracking-widest uppercase mb-3">
            Quién soy
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-6">
            Sobre mí
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
            Soy{' '}
            <span className="text-zinc-200 font-medium">Tecnólogo en Desarrollo de Software</span>{' '}
            de la Universidad Surcolombiana y estudio Ingeniería de Software en la misma
            universidad. He desarrollado proyectos académicos y para negocios reales, y busco
            mi primera oportunidad como desarrollador junior.
          </p>
        </motion.div>

        {/* Cards de highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-6 transition-colors duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/15 transition-colors">
                  <item.icon size={18} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-zinc-100 font-semibold mb-1">{item.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
