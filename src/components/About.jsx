import { motion } from 'framer-motion'
import { GraduationCap, Code2, Layers, Zap } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Próxima Graduación',
    desc: 'Tecnología en Desarrollo de Software · Universidad Surcolombiana · Julio 2026',
  },
  {
    icon: Code2,
    title: 'Stack Principal',
    desc: 'JavaScript & TypeScript como núcleo, con dominio en React, Node.js y Python.',
  },
  {
    icon: Layers,
    title: 'Versatilidad',
    desc: 'Experiencia construyendo desde APIs REST y SPAs hasta apps Android nativas con Compose.',
  },
  {
    icon: Zap,
    title: 'Adaptabilidad',
    desc: 'Capacidad de aprender rápido cualquier tecnología que el proyecto o el equipo requiera.',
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
            Soy estudiante de último semestre de{' '}
            <span className="text-zinc-200 font-medium">Tecnología en Desarrollo de Software</span>{' '}
            en la Universidad Surcolombiana, con pasión por construir software que resuelva
            problemas reales de forma elegante. Mi enfoque principal es el ecosistema
            JavaScript/TypeScript, aunque me adapto con facilidad a cualquier stack.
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
