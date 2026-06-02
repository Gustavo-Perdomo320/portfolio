import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="proyectos" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-emerald-400 text-sm tracking-widest uppercase mb-3">
            Lo que construyo
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
            Proyectos
          </h2>
          <p className="text-zinc-500 text-base max-w-xl">
            Una selección de proyectos donde apliqué distintas tecnologías y arquitecturas
            para resolver problemas reales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
