import { motion } from 'framer-motion'
import {
  FaTooth, FaMagic, FaSun, FaHandHoldingMedical,
  FaTeethOpen, FaTools, FaHeartbeat, FaPuzzlePiece,
  FaChild, FaAmbulance,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  tooth: FaTooth,
  sparkles: FaMagic,
  sun: FaSun,
  extract: FaHandHoldingMedical,
  braces: FaTeethOpen,
  restore: FaTools,
  root: FaHeartbeat,
  prosthesis: FaPuzzlePiece,
  child: FaChild,
  emergency: FaAmbulance,
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-primary-dark/95" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Nuestros Servicios</p>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white">
            Todo para tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              sonrisa perfecta
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon] || FaTooth
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="font-heading font-bold text-white text-lg mb-2">{s.name}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-accent-dark text-text-dark font-bold px-8 py-4 rounded-full transition-all shadow-lg"
          >
            Consultar por un servicio
          </a>
        </motion.div>
      </div>
    </section>
  )
}
