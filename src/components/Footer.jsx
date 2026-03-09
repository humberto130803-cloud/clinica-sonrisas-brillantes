import { FaInstagram, FaFacebook, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-surface-dark border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Logo" className="h-12 rounded-lg" />
              <div>
                <p className="font-heading font-bold text-white text-lg">Sonrisas Brillantes</p>
                <p className="text-white/50 text-sm">{siteConfig.slogan}</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Clínica dental de confianza en La Chorrera, dedicada a cuidar la salud bucal de toda tu familia.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-white/60">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <FaPhoneAlt className="text-primary" /> {siteConfig.phone}
              </a>
              <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#25D366] transition-colors">
                <FaWhatsapp className="text-[#25D366]" /> WhatsApp: {siteConfig.whatsapp}
              </a>
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-primary mt-0.5 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-pink-400 hover:border-pink-400/30 transition-all"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-blue-400 hover:border-blue-400/30 transition-all"
              >
                <FaFacebook className="text-lg" />
              </a>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#25D366] hover:border-[#25D366]/30 transition-all"
              >
                <FaWhatsapp className="text-lg" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="font-heading font-bold text-white mb-2">Horario</h4>
              <p className="text-white/50 text-sm">Lun – Vie: 8:00 a.m. – 6:00 p.m.</p>
              <p className="text-white/50 text-sm">Sábado: 9:00 a.m. – 2:00 p.m.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center">
        <p className="text-white/30 text-sm">
          © {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.
        </p>
        <p className="text-white/20 text-xs mt-1">
          Desarrollado por{' '}
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Axiom Software & AI Solutions
          </a>
        </p>
      </div>
    </footer>
  )
}
