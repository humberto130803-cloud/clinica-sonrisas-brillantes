import { motion } from 'framer-motion'
import { FaStar, FaMapMarkerAlt, FaClock, FaShieldAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const items = [
  {
    icon: <FaStar className="text-accent text-2xl" />,
    label: `${siteConfig.googleRating} Estrellas`,
    sub: `${siteConfig.googleReviewCount} reseñas en Google`,
  },
  {
    icon: <FaMapMarkerAlt className="text-primary text-2xl" />,
    label: 'La Chorrera',
    sub: 'Ubicación céntrica',
  },
  {
    icon: <FaClock className="text-secondary text-2xl" />,
    label: 'Lun – Sáb',
    sub: 'Horario extendido',
  },
  {
    icon: <FaShieldAlt className="text-primary-light text-2xl" />,
    label: 'Profesionales',
    sub: 'Atención de calidad',
  },
]

export default function TrustBar() {
  return (
    <section className="relative bg-primary-dark py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3 justify-center"
            >
              <div className="bg-surface-dark p-3 rounded-xl">{item.icon}</div>
              <div>
                <p className="font-heading font-bold text-white text-sm md:text-base">{item.label}</p>
                <p className="text-white/50 text-xs md:text-sm">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
