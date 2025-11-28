'use client';

import Link from 'next/link';
import { CheckCircle, ArrowRight, Mail, Phone } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function GraciasPage() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="text-green-600" size={60} />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
              ¡Gracias por tu consulta!
            </h1>

            <p className="text-xl text-slate-600 mb-8">
              Recibimos tu mensaje correctamente. Un abogado especialista de nuestro equipo analizará tu caso y te responderá dentro de las próximas <strong>24 horas</strong>.
            </p>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-slate-900">
                ¿Qué sucede ahora?
              </h2>
              <div className="text-left space-y-4">
                <div className="flex items-start">
                  <div className="bg-slate-100 text-slate-800 rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0 mr-4">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Revisión de tu caso</h3>
                    <p className="text-slate-600">
                      Nuestro equipo analizará la información que nos enviaste junto con nuestros asesores médicos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-100 text-slate-800 rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0 mr-4">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Contacto directo</h3>
                    <p className="text-slate-600">
                      Te contactaremos por email o teléfono para explicarte las opciones disponibles.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-100 text-slate-800 rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0 mr-4">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Plan de acción</h3>
                    <p className="text-slate-600">
                      Si tu caso es viable, te propondremos un plan concreto para reclamar tu cobertura.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-lg mb-8 border-l-4 border-slate-700">
              <h3 className="text-lg font-bold mb-3 text-slate-900">
                ¿Necesitás contactarnos con urgencia?
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+541112345678"
                  className="inline-flex items-center justify-center bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                >
                  <Phone className="mr-2" size={18} />
                  Llamar ahora
                </a>
                <a
                  href="https://wa.me/5491112345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-slate-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                >
                  <Mail className="mr-2" size={18} />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-slate-600">
                Mientras tanto, podés conocer más sobre nuestros servicios y casos de éxito:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center bg-slate-200 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
                >
                  Volver al inicio
                  <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link
                  href="/servicios"
                  className="inline-flex items-center justify-center bg-slate-200 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
                >
                  Ver servicios
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
