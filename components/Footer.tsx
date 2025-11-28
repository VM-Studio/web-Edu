import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Columna 1: Información del estudio */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Estudio Legal</h3>
            <p className="mb-4">
              Abogados especializados en reclamos de cobertura para cirugías maxilofaciales, ortognáticas y mentoplastia en Buenos Aires.
            </p>
            <p className="text-sm">
              <strong>Matrícula:</strong> CPACF T° XXX F° XXX
            </p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="hover:text-white transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="mr-2 mt-1 shrink-0" size={20} />
                <a href="mailto:contacto@estudiojuridico.com" className="hover:text-white transition-colors">
                  contacto@estudiojuridico.com
                </a>
              </li>
              <li className="flex items-start">
                <Phone className="mr-2 mt-1 shrink-0" size={20} />
                <a href="tel:+541112345678" className="hover:text-white transition-colors">
                  +54 11 1234-5678
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-2 mt-1 shrink-0" size={20} />
                <span>Buenos Aires, Argentina</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>
              © {new Date().getFullYear()} Estudio Legal. Todos los derechos reservados.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/aviso-legal" className="hover:text-white transition-colors">
                Aviso Legal
              </Link>
              <Link href="/politica-privacidad" className="hover:text-white transition-colors">
                Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
