'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function ContactoPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    obraSocial: '',
    tipoCirugia: '',
    mensaje: '',
    aceptaTerminos: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulación de envío (aquí integrarías tu backend o servicio de email)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Redirigir a página de gracias
    router.push('/gracias');
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Contacto
              </h1>
              <p className="text-xl text-slate-200">
                Contanos tu caso y un abogado especialista te responderá dentro de las próximas 24 horas.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Formulario */}
              <FadeIn>
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                  <h2 className="text-2xl font-bold mb-6 text-slate-900">
                    Envíanos tu consulta
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="nombre" className="block text-sm font-semibold text-slate-700 mb-2">
                        Nombre y apellido *
                      </label>
                      <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        required
                        value={formData.nombre}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                        placeholder="Juan Pérez"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                        placeholder="tu@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="telefono" className="block text-sm font-semibold text-slate-700 mb-2">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        required
                        value={formData.telefono}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                        placeholder="+54 9 11 1234-5678"
                      />
                    </div>

                    <div>
                      <label htmlFor="obraSocial" className="block text-sm font-semibold text-slate-700 mb-2">
                        Obra social / Prepaga *
                      </label>
                      <input
                        type="text"
                        id="obraSocial"
                        name="obraSocial"
                        required
                        value={formData.obraSocial}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                        placeholder="Ej: OSDE, Swiss Medical, IOMA, etc."
                      />
                    </div>

                    <div>
                      <label htmlFor="tipoCirugia" className="block text-sm font-semibold text-slate-700 mb-2">
                        Tipo de cirugía *
                      </label>
                      <select
                        id="tipoCirugia"
                        name="tipoCirugia"
                        required
                        value={formData.tipoCirugia}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                      >
                        <option value="">Seleccioná el tipo de cirugía</option>
                        <option value="maxilofacial">Cirugía maxilofacial</option>
                        <option value="ortognatica">Cirugía ortognática</option>
                        <option value="mentoplastia">Mentoplastia</option>
                        <option value="otra">Otra</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mensaje" className="block text-sm font-semibold text-slate-700 mb-2">
                        Contanos brevemente qué pasó *
                      </label>
                      <textarea
                        id="mensaje"
                        name="mensaje"
                        required
                        rows={5}
                        value={formData.mensaje}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent text-slate-900"
                        placeholder="Describí tu situación: ¿qué cirugía te indicaron?, ¿qué respondió la obra social?, ¿cuándo sucedió?"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-0">
                      <input
                        type="checkbox"
                        id="aceptaTerminos"
                        name="aceptaTerminos"
                        required
                        checked={formData.aceptaTerminos}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 text-slate-600 border-slate-300 rounded focus:ring-slate-500 sm:mr-3"
                      />
                      <label htmlFor="aceptaTerminos" className="text-sm text-slate-600">
                        Acepto que la información ingresada será utilizada para responder a mi consulta. Toda la información será tratada con estricta confidencialidad.
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-slate-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-900 transition-all disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        'Enviando...'
                      ) : (
                        <>
                          Enviar consulta
                          <Send className="ml-2" size={20} />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </FadeIn>

              {/* Información de contacto */}
              <div className="space-y-8">
                <FadeIn delay={0.1}>
                  <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-bold mb-6 text-slate-900">
                      Datos de contacto directo
                    </h2>
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-0">
                        <div className="bg-slate-100 p-3 rounded-lg shrink-0 sm:mr-4 mb-2 sm:mb-0">
                          <Mail className="text-slate-700" size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                          <a
                            href="mailto:contacto@estudiojuridico.com"
                            className="text-slate-700 hover:text-slate-900 transition-colors"
                          >
                            contacto@estudiojuridico.com
                          </a>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-0">
                        <div className="bg-slate-100 p-3 rounded-lg shrink-0 sm:mr-4 mb-2 sm:mb-0">
                          <Phone className="text-slate-700" size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-1">Teléfono</h3>
                          <a
                            href="tel:+541112345678"
                            className="text-slate-700 hover:text-slate-900 transition-colors"
                          >
                            +54 11 1234-5678
                          </a>
                          <p className="text-sm text-slate-600 mt-1">
                            Lunes a viernes de 9:00 a 18:00 hs
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-0">
                        <div className="bg-slate-100 p-3 rounded-lg shrink-0 sm:mr-4 mb-2 sm:mb-0">
                          <MessageCircle className="text-slate-700" size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-1">WhatsApp</h3>
                          <a
                            href="https://wa.me/5491112345678"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-700 hover:text-slate-900 transition-colors"
                          >
                            +54 9 11 1234-5678
                          </a>
                          <p className="text-sm text-slate-600 mt-1">
                            Respondemos en el día
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-0">
                        <div className="bg-slate-100 p-3 rounded-lg shrink-0 sm:mr-4 mb-2 sm:mb-0">
                          <MapPin className="text-slate-700" size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 mb-1">Ubicación</h3>
                          <p className="text-slate-700">
                            Buenos Aires, Argentina
                          </p>
                          <p className="text-sm text-slate-600 mt-1">
                            Consultas presenciales y online
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <div className="bg-slate-50 p-8 rounded-lg border-l-4 border-slate-700">
                    <h3 className="text-xl font-bold mb-3 text-slate-900">
                      🔒 Confidencialidad garantizada
                    </h3>
                    <p className="text-slate-600">
                      Toda la información que nos envíes será tratada con estricta confidencialidad profesional. Tu consulta es privada y está protegida por el secreto profesional.
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h3 className="text-xl font-bold mb-4 text-slate-900">
                      Horarios de atención
                    </h3>
                    <div className="space-y-2 text-slate-600">
                      <p><strong>Lunes a viernes:</strong> 9:00 a 18:00 hs</p>
                      <p><strong>Sábados:</strong> Solo con turno previo</p>
                      <p className="text-sm text-slate-500 mt-4">
                        Las consultas por email y WhatsApp son respondidas en un plazo máximo de 24 horas hábiles.
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa (placeholder) */}
      <section className="py-0">
        <div className="w-full h-96 bg-gray-300 flex items-center justify-center">
          <div className="text-center text-gray-600">
            <MapPin size={48} className="mx-auto mb-2" />
            <p className="text-lg font-semibold">Mapa de ubicación</p>
            <p className="text-sm">(Aquí se puede integrar Google Maps con la ubicación real)</p>
          </div>
        </div>
      </section>
    </>
  );
}
