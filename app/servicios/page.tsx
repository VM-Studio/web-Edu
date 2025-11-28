'use client';

import Link from 'next/link';
import { Stethoscope, HeartPulse, Brain, CheckCircle, ArrowRight } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Nuestros Servicios
              </h1>
              <p className="text-xl text-slate-200">
                Nos dedicamos exclusivamente a reclamos de cobertura de cirugías maxilofaciales, ortognáticas y mentoplastia en Buenos Aires.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-slate-600 mb-6">
                Cuando tu obra social o prepaga rechaza la cobertura de una cirugía que tu médico indicó, puede sentirse como una situación sin salida. Pero <strong>tenés derechos concretos</strong> que podemos hacer valer.
              </p>
              <p className="text-lg text-slate-600">
                Trabajamos con las palabras clave que importan: <span className="font-semibold text-slate-800">reclamo de cobertura</span>, <span className="font-semibold text-slate-800">amparo salud</span>, <span className="font-semibold text-slate-800">obra social</span>, <span className="font-semibold text-slate-800">prepaga</span>, en <span className="font-semibold text-slate-800">Buenos Aires</span>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Servicio 1: Cirugías Maxilofaciales */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="bg-slate-100 p-3 rounded-lg mr-4">
                      <Stethoscope className="text-slate-700" size={40} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                      Cirugías Maxilofaciales
                    </h2>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Las cirugías maxilofaciales abarcan una amplia gama de intervenciones necesarias para corregir:
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Fracturas faciales y mandibulares</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Correcciones óseas funcionales</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Malformaciones congénitas o adquiridas</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Problemas de articulación temporomandibular (ATM)</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm border-l-4 border-slate-700">
                  <h3 className="text-xl font-bold mb-4 text-red-700">
                    ⚠️ Problema típico
                  </h3>
                  <p className="text-slate-600 mb-4">
                    &ldquo;La obra social dice que es estética&rdquo;
                  </p>
                  <p className="text-slate-600 mb-6">
                    Este es el rechazo más común. Muchas obras sociales y prepagas intentan clasificar estas cirugías como estéticas para evitar cubrirlas. Sin embargo, cuando existe <strong>indicación médica funcional</strong> y respaldo de profesionales, la ley está de tu lado.
                  </p>
                  <p className="text-slate-600 font-semibold mb-4">
                    Nosotros demostramos que tu cirugía es funcional y necesaria.
                  </p>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                  >
                    Consultar por cirugía maxilofacial
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Servicio 2: Cirugías Ortognáticas */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div className="order-2 md:order-1 bg-white p-8 rounded-lg shadow-sm border-l-4 border-slate-700">
                  <h3 className="text-xl font-bold mb-4 text-red-700">
                    ⚠️ Problema típico
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Las cirugías ortognáticas suelen ser largas, complejas y costosas. Por eso, las prepagas y obras sociales tienden a negarlas o cubrir solo una parte mínima.
                  </p>
                  <p className="text-slate-600 mb-6">
                    Cuando tu médico indica una cirugía ortognática completa por problemas funcionales para comer, respirar o hablar, <strong>la ley protege tu derecho a recibir cobertura integral</strong>.
                  </p>
                  <p className="text-slate-600 font-semibold mb-4">
                    No aceptes coberturas parciales que te dejen con gastos imposibles de afrontar.
                  </p>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                  >
                    Consultar por cirugía ortognática
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
                <div className="order-1 md:order-2">
                  <div className="flex items-center mb-4">
                    <div className="bg-slate-100 p-3 rounded-lg mr-4">
                      <HeartPulse className="text-slate-700" size={40} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                      Cirugías Ortognáticas
                    </h2>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Las cirugías ortognáticas corrigen la posición de los maxilares y son fundamentales cuando existen:
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Problemas de mordida (maloclusión severa)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Dificultades para masticar o deglutir</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Problemas respiratorios (apnea del sueño)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Asimetrías faciales severas</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Dolor crónico en ATM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Servicio 3: Mentoplastia */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="bg-slate-100 p-3 rounded-lg mr-4">
                      <Brain className="text-slate-700" size={40} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                      Mentoplastia
                    </h2>
                  </div>
                  <p className="text-slate-600 mb-4">
                    La mentoplastia (cirugía del mentón) no siempre es cosmética. En muchos casos forma parte de un tratamiento integral cuando:
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Es parte complementaria de una cirugía ortognática</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Corrige retrognatia o prognatismo mandibular</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Forma parte del plan de tratamiento maxilofacial</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="text-slate-700 mr-2 mt-1 shrink-0" size={20} />
                      <span className="text-slate-600">Tiene indicación funcional documentada</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm border-l-4 border-slate-700">
                  <h3 className="text-xl font-bold mb-4 text-red-700">
                    ⚠️ Aclaración importante
                  </h3>
                  <p className="text-slate-600 mb-4">
                    No se trata de cirugía estética &ldquo;cosmética&rdquo; cuando hay indicación médica.
                  </p>
                  <p className="text-slate-600 mb-6">
                    Cuando la mentoplastia forma parte de un <strong>tratamiento integral maxilofacial</strong> o corrige problemas funcionales, la obra social o prepaga debe cubrirla según lo establece la normativa vigente.
                  </p>
                  <p className="text-slate-600 font-semibold mb-4">
                    Te asesoramos sobre tus derechos y cómo reclamarlos efectivamente.
                  </p>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                  >
                    Consultar por mentoplastia
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Otros servicios */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6 text-slate-900">
                Otros servicios relacionados
              </h2>
              <p className="text-slate-600 mb-8">
                También brindamos asesoramiento y representación legal para reclamos relacionados con:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                  <h3 className="font-bold mb-2 text-slate-900">Estudios complementarios</h3>
                  <p className="text-slate-600 text-sm">Tomografías, radiografías, resonancias que la obra social rechaza cubrir</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                  <h3 className="font-bold mb-2 text-slate-900">Internaciones</h3>
                  <p className="text-slate-600 text-sm">Cobertura de internación pre y post quirúrgica</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                  <h3 className="font-bold mb-2 text-slate-900">Tratamientos pre-quirúrgicos</h3>
                  <p className="text-slate-600 text-sm">Ortodoncia previa, estudios preparatorios</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                  <h3 className="font-bold mb-2 text-slate-900">Controles post-operatorios</h3>
                  <p className="text-slate-600 text-sm">Seguimiento médico posterior a la cirugía</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Proceso de trabajo */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
                ¿Cómo trabajamos?
              </h2>
              <div className="space-y-8">
                <FadeIn delay={0.1}>
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="bg-slate-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0 mb-2 sm:mb-0 sm:mr-6">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-slate-900">Envío de documentación</h3>
                      <p className="text-slate-600">
                        Nos enviás por WhatsApp, email o formulario: los estudios médicos, la indicación de cirugía, el rechazo de tu obra social/prepaga, y tu plan de cobertura.
                      </p>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="bg-slate-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0 mb-2 sm:mb-0 sm:mr-6">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-slate-900">Evaluación jurídica sin costo inicial</h3>
                      <p className="text-slate-600">
                        Analizamos tu caso junto con nuestro equipo médico asesor. Te explicamos las posibilidades reales de éxito, los tiempos estimados y las opciones legales disponibles. Todo sin compromiso.
                      </p>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="bg-slate-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0 mb-2 sm:mb-0 sm:mr-6">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-slate-900">Presentación del reclamo o amparo</h3>
                      <p className="text-slate-600">
                        Preparamos toda la documentación legal necesaria y presentamos el reclamo administrativo o, si corresponde, iniciamos directamente un amparo de salud ante la justicia.
                      </p>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.4}>
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="bg-slate-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0 mb-2 sm:mb-0 sm:mr-6">
                      4
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-slate-900">Acompañamiento hasta la resolución</h3>
                      <p className="text-slate-600">
                        Te mantenemos informado en cada etapa del proceso. Seguimos el expediente, respondemos a cada requerimiento y no paramos hasta obtener la cobertura que te corresponde por ley.
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                ¿Querés que analicemos tu caso?
              </h2>
              <p className="text-xl mb-8 text-slate-200">
                La primera consulta es gratuita y sin compromiso. Evaluamos tu situación y te explicamos todas las opciones disponibles.
              </p>
              <Link
                href="/contacto"
                className="inline-flex items-center bg-white text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-100 transition-all hover:scale-105 shadow-lg"
              >
                Contame tu caso ahora
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
