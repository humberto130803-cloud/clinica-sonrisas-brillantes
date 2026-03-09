import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

const highlights = [
  'Más de 85 reseñas positivas en Google',
  'Ubicación céntrica en La Chorrera',
  'Atención amable y profesional',
  'Tecnología moderna y segura',
  'Precios accesibles para toda la familia',
  'Horario extendido incluyendo sábados',
]

export default function About() {
  return (
    <section id="nosotros" className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-surface-dark" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div
                className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80)',
                }}
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white font-heading font-bold p-6 rounded-2xl shadow-xl">
                <p className="text-3xl">4.8</p>
                <p className="text-sm opacity-80">en Google</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Sobre Nosotros</p>
            <h2 className="font-heading font-black text-3xl md:text-4xl text-white leading-tight mb-6">
              Tu clínica dental de{' '}
              <span className="text-accent">confianza</span> en La Chorrera
            </h2>
            <p className="text-white/70 leading-relaxed mb-8">
              En Clínica Dental Sonrisas Brillantes nos dedicamos a cuidar la salud bucal de toda tu
              familia. Ofrecemos atención personalizada con profesionales comprometidos, en un ambiente
              cómodo y con la mejor tecnología para garantizar resultados de calidad.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-2"
                >
                  <FaCheckCircle className="text-secondary flex-shrink-0" />
                  <span className="text-white/80 text-sm">{h}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
