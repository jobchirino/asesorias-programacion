'use client'

import { motion } from 'framer-motion'
import { 
  Code2, 
  Braces, 
  FileCode, 
  FileType, 
  Layers,
  Globe
} from 'lucide-react'

const languages = [
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: FileCode,
    color: 'from-yellow-400 to-yellow-500',
    description: 'Lógica de programación, manipulación del DOM, Async/Await, y proyectos prácticos como calculadoras y juegos.',
    topics: ['ES6+', 'DOM', 'Promesas', 'APIs']
  },
  {
    id: 'php',
    name: 'PHP',
    icon: Code2,
    color: 'from-indigo-500 to-purple-600',
    description: 'Conexión a bases de datos MySQL, sesiones, formularios, y fundamentos de backend con Laravel.',
    topics: ['MySQL', 'POO', 'Forms', 'Sessions']
  },
  {
    id: 'python',
    name: 'Python',
    icon: Braces,
    color: 'from-blue-400 to-cyan-500',
    description: 'Sintaxis limpia, estructuras de datos, POO, y scripts de automatización para tus proyectos universitarios.',
    topics: ['Sintaxis', 'Listas', 'POO', 'Archivos']
  },
  {
    id: 'html',
    name: 'HTML5',
    icon: Globe,
    color: 'from-orange-400 to-red-500',
    description: 'Estructura semántica, formularios, tablas, accesibilidad y todo lo básico para tus páginas web.',
    topics: ['Semántica', 'Forms', 'SEO', 'Accesibilidad']
  },
  {
    id: 'css',
    name: 'CSS3',
    icon: Layers,
    color: 'from-cyan-400 to-blue-500',
    description: 'Diseño responsivo con Flexbox y Grid, animaciones, transiciones y modern layout techniques.',
    topics: ['Flexbox', 'Grid', 'Animaciones', 'Responsive']
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

export default function LanguagesSection() {
  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            Lenguajes Fundamentales
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Domina los <span className="gradient-text">Lenguajes</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Estos son los pilares que necesitas para salvar tu trimestre. 
            Cada uno con enfoque práctico y orientado a proyectos reales.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {languages.map((lang) => (
            <motion.div
              key={lang.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02, 
                transition: { duration: 0.3 }
              }}
              className="group relative p-6 rounded-2xl glass-card overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${lang.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${lang.color} mb-4`}>
                <lang.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                {lang.name}
              </h3>

              <p className="text-slate-400 mb-4 leading-relaxed">
                {lang.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {lang.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${lang.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          {/* <p className="text-slate-500 text-sm">
            +50 estudiantes ayudados a aprobar sus cursos
          </p> */}
        </motion.div>
      </div>
    </section>
  )
}
