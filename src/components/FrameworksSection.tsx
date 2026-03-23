'use client'

import { motion } from 'framer-motion'
import { Atom, Box, Smartphone } from 'lucide-react'

const frameworks = [
  {
    name: 'Next.js',
    icon: Atom,
    color: 'from-slate-800 to-slate-700 border-slate-700'
  },
  {
    name: 'Laravel',
    icon: Box,
    color: 'from-red-900/50 to-red-800/50 border-red-700/50'
  },
  {
    name: 'React Native',
    icon: Smartphone,
    color: 'from-blue-900/50 to-blue-800/50 border-blue-700/50'
  }
]

export default function FrameworksSection() {
  return (
    <section className="relative py-12 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="text-xs uppercase tracking-widest text-slate-500 mb-2 block">
            También disponible
          </span>
          <h3 className="text-lg sm:text-xl text-slate-400">
            ¿Necesitas ayuda con <span className="text-cyan-400">Frameworks</span>?
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {frameworks.map((fw, index) => (
            <motion.div
              key={fw.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`flex items-center gap-3 px-5 py-3 rounded-full border ${fw.color} bg-slate-900/50 backdrop-blur-sm`}
            >
              <fw.icon className="w-4 h-4 text-slate-300" />
              <span className="text-sm font-medium text-slate-300">{fw.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-slate-600 text-xs mt-6"
        >
          Para proyectos avanzados y de mayor complejidad
        </motion.p>
      </div>
    </section>
  )
}
