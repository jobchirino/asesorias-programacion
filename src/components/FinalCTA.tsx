'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Monitor, MapPin, Clock, ArrowRight } from 'lucide-react'

const WHATSAPP_LINK = 'https://wa.me/04124737115?text=Hola%20Job,%20quiero%20agendar%20una%20asesoría'

export default function FinalCTA() {
  return (
    <section className="relative py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 md:p-12 rounded-3xl glass-card overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-violet-500/5" />
          
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-violet-500/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                ¿Listo para <span className="gradient-text">salvar tu materia</span>?
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Da el primer paso. Agenda tu primera asesoría y juntos encontraremos 
                la mejor estrategia para ti.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid sm:grid-cols-3 gap-4 mb-10"
            >
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/50">
                <Monitor className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Online</p>
                  <p className="text-xs text-slate-500">Vía Zoom/Meet</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/50">
                <MapPin className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Presencial</p>
                  <p className="text-xs text-slate-500">Zona acordada</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/50">
                <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Flexible</p>
                  <p className="text-xs text-slate-500">A tu horario</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 font-bold rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(34,211,238,0.5)]"
              >
                <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
                <span>Contactar por WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="mt-4 text-slate-500 text-sm">
                Respuesta en menos de 24 horas
              </p>
            </motion.div>
          </div>
        </motion.div>

        <footer className="mt-16 text-center">
          <p className="text-slate-600 text-sm">
            © 2026 Job. Todos los derechos reservados.
          </p>
          <p className="text-slate-700 text-xs mt-2">
            Desarrollador web
          </p>
        </footer>
      </div>
    </section>
  )
}
