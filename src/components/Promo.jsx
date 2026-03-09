import { motion } from 'framer-motion'
import { FaWhatsapp, FaTag } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const promos = [
  {
    title: 'Limpieza Dental',
    subtitle: 'Evaluación + Eliminación de Sarro + Indicaciones',
    price: '2 x $50.00',
    image: '/post_5.jpg',
  },
  {
    title: 'Blanqueamiento Dental',
    subtitle: 'Procedimiento profesional con resultados rápidos',
    price: '$80.00',
    image: '/post_4.jpg',
  },
]

export default function Promo() {
  return (
    <section className="relative py-20 md:py-28 bg-surface-dark">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            <FaTag className="inline mr-2" />
            Promociones
          </p>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white">
            Ofertas especiales para ti
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {promos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative group rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-square md:aspect-[4/3]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-accent font-heading font-bold text-3xl md:text-4xl mb-1">{p.price}</p>
                <h3 className="font-heading font-bold text-white text-xl mb-1">{p.title}</h3>
                <p className="text-white/60 text-sm mb-4">{p.subtitle}</p>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-all"
                >
                  <FaWhatsapp />
                  Consultar promoción
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
