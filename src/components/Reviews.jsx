import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className={i < count ? 'text-accent' : 'text-white/20'} />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="opiniones" className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-primary-dark/95" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Opiniones</p>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white mb-6">
            Lo que dicen{' '}
            <span className="text-accent">nuestros pacientes</span>
          </h2>

          <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-8 py-4">
            <FaGoogle className="text-3xl text-white" />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-3xl text-accent">{siteConfig.googleRating}</span>
                <Stars count={5} />
              </div>
              <p className="text-white/60 text-sm">{siteConfig.googleReviewCount} reseñas en Google</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all"
            >
              <Stars count={r.rating} />
              <p className="text-white/70 mt-4 text-sm leading-relaxed italic">"{r.text}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                  {r.name.charAt(0)}
                </div>
                <p className="font-semibold text-white text-sm">{r.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
