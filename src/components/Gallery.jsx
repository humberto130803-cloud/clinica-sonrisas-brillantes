import { motion } from 'framer-motion'

const photos = [
  { src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80', alt: 'Consultorio dental', span: 'md:col-span-2 md:row-span-2' },
  { src: '/post_3.jpg', alt: 'Promoción limpieza dental', span: '' },
  { src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80', alt: 'Tratamiento dental', span: '' },
  { src: '/post_11.jpg', alt: 'Emergencias dentales', span: '' },
  { src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80', alt: 'Sonrisa perfecta', span: '' },
  { src: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80', alt: 'Equipo dental', span: 'md:col-span-2' },
]

export default function Gallery() {
  return (
    <section className="relative py-20 md:py-28 bg-primary-dark">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Galería</p>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-white">
            Conoce nuestra{' '}
            <span className="text-accent">clínica</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`rounded-2xl overflow-hidden group ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
