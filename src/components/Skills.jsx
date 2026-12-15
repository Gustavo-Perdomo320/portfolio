import { motion } from 'framer-motion'

const groups = [
  {
    label: 'Frontend',
    color: 'emerald',
    skills: ['JavaScript', 'TypeScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Backend',
    color: 'blue',
    skills: ['Python', 'Flask', 'Node.js', 'PHP', 'MySQL', 'SQLite', 'Firebase', 'REST APIs', 'JWT'],
  },
  {
    label: 'Mobile Android',
    color: 'violet',
    skills: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'Room DB', 'Retrofit', 'MVVM'],
  },
  {
    label: 'Herramientas',
    color: 'amber',
    skills: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Figma', 'Postman'],
  },
]

const colorMap = {
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:bg-emerald-500/20',
    dot:   'bg-emerald-400',
    label: 'text-emerald-400',
  },
  blue: {
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:bg-blue-500/20',
    dot:   'bg-blue-400',
    label: 'text-blue-400',
  },
  violet: {
    badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:bg-violet-500/20',
    dot:   'bg-violet-400',
    label: 'text-violet-400',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:bg-amber-500/20',
    dot:   'bg-amber-400',
    label: 'text-amber-400',
  },
}

export default function Skills() {
  return (
    <section id="habilidades" className="py-28 px-6 bg-zinc-900/40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-emerald-400 text-sm tracking-widest uppercase mb-3">
            Tecnologías
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">
            Habilidades
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {groups.map((group, gi) => {
            const colors = colorMap[group.color]
            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
                  <span className={`font-mono text-xs tracking-widest uppercase font-semibold ${colors.label}`}>
                    {group.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-200 cursor-default ${colors.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
