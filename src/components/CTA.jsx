import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white mb-6">
            ¿Listo para tu mejor sonrisa?
          </h2>
          <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y descubre por qué somos la clínica dental favorita de La Chorrera.
            ¡Te esperamos!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-dark font-bold px-8 py-4 rounded-full text-lg transition-all hover:shadow-2xl hover:scale-105 flex items-center gap-3"
            >
              <FaWhatsapp className="text-[#25D366] text-2xl" />
              Escribir por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:bg-white hover:text-primary-dark flex items-center gap-3"
            >
              <FaPhoneAlt />
              Llamar: {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
