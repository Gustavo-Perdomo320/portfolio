import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-2xl p-7 flex flex-col group transition-colors duration-300"
    >
      {/* Categoría */}
      <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase mb-3">
        {project.category}
      </span>

      {/* Nombre y tagline */}
      <h3 className="text-2xl font-bold text-zinc-100 mb-1 group-hover:text-emerald-300 transition-colors duration-200">
        {project.name}
      </h3>
      <p className="text-zinc-500 text-sm font-medium italic mb-4">{project.tagline}</p>

      {/* Descripción */}
      <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map(t => (
          <span
            key={t}
            className="px-2.5 py-1 bg-zinc-800 text-zinc-400 border border-zinc-700/50 text-xs font-mono rounded-md"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Botones */}
      <div className="flex items-center gap-3">
        {project.liveUrl && project.liveUrl !== '#' && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500/50 rounded-xl text-sm font-medium transition-all duration-200"
        >
          <ExternalLink size={14} />
          Ver Proyecto
        </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded-xl text-sm transition-all duration-200 border border-zinc-700/50"
          >
            <Github size={14} />
            GitHub
          </a>
        )}
      </div>
    </motion.article>
  )
}
