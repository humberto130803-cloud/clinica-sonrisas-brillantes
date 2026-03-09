import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-20 md:py-28 bg-surface-dark">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Encuéntranos</p>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white">
            Horario y{' '}
            <span className="text-primary">ubicación</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="font-heading font-bold text-white text-lg mb-4 flex items-center gap-2">
                <FaClock className="text-primary" /> Horario de Atención
              </h3>
              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div
                    key={i}
                    className={`flex justify-between py-2 ${
                      i < siteConfig.hours.length - 1 ? 'border-b border-white/5' : ''
                    } ${h.time === 'Cerrado' ? 'text-white/40' : 'text-white/80'}`}
                  >
                    <span className="font-medium">{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary text-xl flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Dirección</p>
                  <p className="text-white/60 text-sm">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-primary text-xl flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Teléfono</p>
                  <p className="text-white/60 text-sm">{siteConfig.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaWhatsapp className="text-[#25D366] text-xl flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">WhatsApp</p>
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm hover:underline"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-2xl min-h-[400px]"
          >
            <iframe
              title="Ubicación de Clínica Dental Sonrisas Brillantes"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.78!3d8.88!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca5400e03e8b3%3A0x4fa5e3c8e7d0f1a2!2sLa%20Chorrera%2C%20Panama!5e0!3m2!1ses!2spa!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
