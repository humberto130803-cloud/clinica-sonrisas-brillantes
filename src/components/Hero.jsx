import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/90 via-primary-dark/70 to-secondary/30" />

      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <img src="/logo.jpg" alt="Logo" className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-2xl shadow-2xl" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading font-black text-4xl sm:text-5xl md:text-7xl text-white leading-tight"
        >
          Tu Sonrisa,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-secondary">
            Nuestro Compromiso
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
        >
          Clínica dental de confianza en La Chorrera con más de{' '}
          <span className="text-accent font-semibold">{siteConfig.googleReviewCount} reseñas</span>{' '}
          y una calificación de{' '}
          <span className="text-accent font-semibold">{siteConfig.googleRating} estrellas</span> en Google.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg shadow-[#25D366]/30 flex items-center gap-3"
          >
            <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform" />
            Agendar Cita por WhatsApp
          </a>
          <a
            href="#servicios"
            className="border-2 border-white/30 hover:border-primary text-white hover:text-primary font-semibold px-8 py-4 rounded-full text-lg transition-all flex items-center gap-2"
          >
            Ver Servicios
            <FaArrowDown className="text-sm" />
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,60 1440,80 L1440,120 L0,120 Z"
            fill="#0A1628"
          />
        </svg>
      </div>
    </section>
  )
}
