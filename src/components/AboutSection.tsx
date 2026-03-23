'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Users, Lightbulb, Trophy } from 'lucide-react'

const stats = [
  { icon: Users, value: '50+', label: 'Estudiantes' },
  { icon: GraduationCap, value: '3', label: 'Años Exp.' },
  { icon: Trophy, value: '95%', label: 'Aprobados' },
  { icon: Lightbulb, value: '20+', label: 'Proyectos' }
]

export default function AboutSection() {
  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-violet-500/10 text-violet-400 text-sm font-medium mb-4">
              Sobre mí
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Soy <span className="gradient-text">Job</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Entiendo la presión de la universidad. He estado ahí, y sé lo frustrante 
              que es cuando los profes explican con tecnicismos que no ayudan a entender 
              de verdad.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Con 3 años desarrollando proyectos web completos, puedo enseñarte no solo 
              a aprobar, sino a <span className="text-cyan-400">entender</span> lo que haces.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm">
                Sin tecnicismos
              </span>
              <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm">
                Enfoque práctico
              </span>
              <span className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 text-sm">
                A tu ritmo
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 rounded-2xl glass-card text-center group hover:border-cyan-500/30 transition-colors"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
