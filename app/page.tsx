'use client';

import Link from 'next/link';
import { ArrowRight, Scale, Users, FileCheck, Phone } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.4),_transparent_65%)]" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-slate-900/70 to-transparent" />
        </div>
        <div className="relative container mx-auto px-4">
          <FadeIn>
            <div className="max-w-5xl mx-auto text-center space-y-8">
              <p className="eyebrow text-white/70">Estudio boutique en derecho a la salud</p>
              <h1
                className="hero-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight"
                style={{ color: '#ffffff' }}
              >
                Abogado especialista en reclamos de cobertura para cirugías maxilofaciales en Buenos Aires
              </h1>
              <p className="text-lg md:text-2xl text-slate-200 leading-relaxed">
                Te ayudamos a que tu obra social o prepaga cubra la cirugía maxilofacial, ortognática o mentoplastia que tu médico indicó.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contacto"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-slate-900"
                >
                  Contame tu caso (consulta gratuita)
                  <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
                </Link>
                <a
                  href="https://wa.me/5491112345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900/90 px-8 py-4 text-lg font-semibold shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5"
                >
                  WhatsApp directo
                  <Phone size={20} />
                </a>
              </div>
              <p className="text-slate-300 flex items-center justify-center gap-2 text-sm md:text-base">
                <Scale size={20} />
                Equipo de abogados y médicos especialistas en derecho a la salud
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-8">
                <div className="rounded-2xl bg-white/5 border border-white/15 p-6">
                  <div className="text-3xl font-semibold text-white">+120</div>
                  <p className="text-slate-300 text-sm">Autorizaciones conseguidas para cirugías maxilofaciales y ortognáticas.</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/15 p-6">
                  <div className="text-3xl font-semibold text-white">48 hs</div>
                  <p className="text-slate-300 text-sm">Tiempo promedio de respuesta para la primera estrategia legal.</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/15 p-6">
                  <div className="text-3xl font-semibold text-white">100%</div>
                  <p className="text-slate-300 text-sm">Compromiso con cada expediente: nos ocupamos hasta obtener la cobertura.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Cómo te ayudamos */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-slate-50/80">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="eyebrow mb-4">Proceso claro</p>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                ¿Cómo te ayudamos?
              </h2>
              <p className="text-lg text-slate-600">
                Combinamos estrategia jurídica y soporte médico para destrabar la cobertura que te corresponde y mantenerte contenido durante todo el camino.
              </p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="card-legal bg-white/80 p-8 text-center transition-all hover:-translate-y-1">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-900/5 text-slate-900">
                  <FileCheck size={28} />
                </div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 mb-2">Paso 01</p>
                <h3 className="text-2xl font-semibold mb-4">Análisis del caso</h3>
                <p className="text-slate-600">
                  Revisamos tu historia clínica, el rechazo de la obra social y validamos con nuestro equipo médico la estrategia más sólida.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card-legal bg-white/80 p-8 text-center transition-all hover:-translate-y-1">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-900/5 text-slate-900">
                  <Scale size={28} />
                </div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 mb-2">Paso 02</p>
                <h3 className="text-2xl font-semibold mb-4">Preparamos el reclamo</h3>
                <p className="text-slate-600">
                  Redactamos pedidos formales, intimaciones y, si es necesario, iniciamos un amparo de salud para conseguir una medida rápida.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card-legal bg-white/80 p-8 text-center transition-all hover:-translate-y-1">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-900/5 text-slate-900">
                  <Users size={28} />
                </div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 mb-2">Paso 03</p>
                <h3 className="text-2xl font-semibold mb-4">Acompañamiento total</h3>
                <p className="text-slate-600">
                  Te mantenemos informado, coordinamos estudios y seguimos cada expediente hasta obtener la cobertura completa.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Problemas típicos */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="eyebrow mb-4">Escenarios reales</p>
              <h2 className="text-3xl md:text-4xl font-semibold">
                Problemas típicos que resolvemos
              </h2>
            </div>
          </FadeIn>
          <div className="max-w-5xl mx-auto space-y-6">
            <FadeIn delay={0.1}>
              <div className="card-legal bg-white/90 p-8 border-l-4 border-slate-900/70">
                <h3 className="text-2xl font-semibold mb-3">
                  "La obra social rechazó mi cirugía maxilofacial"
                </h3>
                <p className="text-slate-600">
                  Muchas obras sociales rechazan estas cirugías alegando que son estéticas. La ley argentina ampara al paciente cuando existe indicación médica funcional. Te ayudamos a demostrar la necesidad médica y obtener la cobertura.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card-legal bg-white/90 p-8 border-l-4 border-slate-900/70">
                <h3 className="text-2xl font-semibold mb-3">
                  "Me cubre solo una parte de la cirugía ortognática"
                </h3>
                <p className="text-slate-600">
                  Las coberturas parciales suelen dejar al paciente con gastos imposibles de afrontar. Cuando tu médico indica una cirugía ortognática completa, tenés derecho a cobertura integral. Reclamamos lo que te corresponde.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card-legal bg-white/90 p-8 border-l-4 border-slate-900/70">
                <h3 className="text-2xl font-semibold mb-3">
                  "No quieren cubrir la mentoplastia aunque el cirujano la indicó"
                </h3>
                <p className="text-slate-600">
                  Cuando la mentoplastia forma parte de un tratamiento integral maxilofacial o corrige problemas funcionales, la obra social o prepaga debe cubrirla. Te asesoramos sobre tus derechos y cómo reclamarlos.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="eyebrow mb-4">Ventajas del estudio</p>
              <h2 className="text-3xl md:text-4xl font-semibold">¿Por qué elegirnos?</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="card-legal bg-white p-8">
                <h3 className="text-2xl font-semibold mb-4">
                  Especialización en cirugías maxilofaciales
                </h3>
                <p className="text-slate-600">
                  Estudio boutique enfocado exclusivamente en reclamos de cobertura para cirugías maxilofaciales, ortognáticas y mentoplastia.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card-legal bg-white p-8">
                <h3 className="text-2xl font-semibold mb-4">
                  Trabajo conjunto con médicos
                </h3>
                <p className="text-slate-600">
                  Elaboramos cada reclamo con el respaldo de especialistas médicos que fundamentan la necesidad funcional de la cirugía.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card-legal bg-white p-8">
                <h3 className="text-2xl font-semibold mb-4">
                  Experiencia en amparos de salud
                </h3>
                <p className="text-slate-600">
                  Litigamos a diario contra obras sociales y prepagas. Sabemos qué documentación piden los jueces y cómo acelerar una medida cautelar.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="card-legal bg-white p-8">
                <h3 className="text-2xl font-semibold mb-4">
                  Atención personalizada en Buenos Aires
                </h3>
                <p className="text-slate-600">
                  Nos ocupamos personalmente de tu expediente, con comunicación directa por WhatsApp y reuniones presenciales cuando lo necesites.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Casos de éxito */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="eyebrow mb-4">Resultados concretos</p>
              <h2 className="text-3xl md:text-4xl font-semibold">Casos que resolvimos</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-white">
            <FadeIn delay={0.1}>
              <div className="card-legal bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
                <div className="text-4xl font-semibold mb-2">100%</div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-4">Cobertura obtenida</p>
                <p className="text-sm text-white">
                  Paciente de 32 años con cirugía ortognática rechazada por obra social. Logramos la cobertura completa en 45 días mediante amparo de salud.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card-legal bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
                <div className="text-4xl font-semibold mb-2">30 días</div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-4">Tiempo de resolución</p>
                <p className="text-sm text-white">
                  Paciente de 28 años con mentoplastia y cirugía maxilofacial. La prepaga cubría solo 40%. Obtuvimos cobertura total en menos de un mes.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card-legal bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
                <div className="text-4xl font-semibold mb-2">$0</div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-4">Costo inicial</p>
                <p className="text-sm text-white">
                  Paciente de 35 años con cirugía maxilofacial por malformación. Rechazada como "estética". Sin costos iniciales, logramos la autorización completa.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <p className="eyebrow mb-4">Preguntas frecuentes</p>
              <h2 className="text-3xl md:text-4xl font-semibold">Lo que más nos consultan</h2>
            </div>
          </FadeIn>
          <div className="max-w-3xl mx-auto space-y-6">
            <FadeIn delay={0.1}>
              <div className="card-legal bg-white p-6">
                <h3 className="text-xl font-semibold mb-3">
                  ¿Cuánto tarda un amparo por cirugía maxilofacial?
                </h3>
                <p className="text-slate-600">
                  Los tiempos varían según cada caso, pero generalmente obtenemos resoluciones favorables entre 30 y 60 días. En casos urgentes, podemos solicitar medidas cautelares para acelerar el proceso.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card-legal bg-white p-6">
                <h3 className="text-xl font-semibold mb-3">
                  ¿Tengo costo si pierdo el caso?
                </h3>
                <p className="text-slate-600">
                  En la primera consulta gratuita evaluamos tu caso y explicamos los honorarios. En muchos casos, no hay costos iniciales y solo cobramos cuando logramos el resultado.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card-legal bg-white p-6">
                <h3 className="text-xl font-semibold mb-3">
                  ¿Qué documentos necesitan para analizar mi situación?
                </h3>
                <p className="text-slate-600">
                  Indicaciones médicas, rechazo o respuesta de la obra social/prepaga, plan de salud y estudios complementarios (radiografías, tomografías, etc.). Podés enviarnos todo digital.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="card-legal bg-white p-6">
                <h3 className="text-xl font-semibold mb-3">
                  ¿Qué pasa si dicen que la cirugía es estética?
                </h3>
                <p className="text-slate-600">
                  Es el argumento más común para rechazar coberturas. Cuando hay indicación médica funcional (masticación, respiración, dolor, malformaciones), la cirugía no es estética y debe ser cubierta. Lo demostramos con pericias y jurisprudencia.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Presentación del abogado */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="card-legal bg-white p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                  <div className="order-2 md:order-1">
                    <p className="eyebrow mb-4">Sobre el estudio</p>
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                      Protección legal a medida para tu cirugía
                    </h2>
                    <p className="text-slate-600 mb-4">
                      Soy <strong>[Nombre del Abogado]</strong>, abogado especializado en derecho a la salud con más de [X] años de experiencia en reclamos contra obras sociales y prepagas.
                    </p>
                    <p className="text-slate-600 mb-4">
                      Atiendo personalmente cada expediente y trabajo con un equipo médico que aporta informes técnicos, lo que nos permite sostener legalmente la urgencia de tu tratamiento.
                    </p>
                    <p className="text-slate-600 mb-6">
                      Nuestro enfoque es cercano y transparente: comunicamos cada avance por WhatsApp, coordinamos estudios y presentamos recursos inmediatos cuando la situación lo exige.
                    </p>
                    <Link
                      href="/contacto"
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-6 py-3 font-semibold transition-all hover:bg-slate-800"
                    >
                      Consultar mi caso
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                  <div className="order-1 md:order-2">
                    <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
                      <div className="absolute inset-4 border border-white/20 rounded-3xl" />
                      <div className="relative text-7xl">⚖️</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-12 md:px-16 md:py-16">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_55%)]" />
              <div className="relative max-w-4xl mx-auto text-center">
                <p className="eyebrow text-white/70 mb-4">Respuesta en menos de 24hs</p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                  Contanos tu caso y activamos la estrategia legal de inmediato
                </h2>
                <p className="text-lg md:text-xl text-white/80 mb-10">
                  No permitas que tu obra social o prepaga retrase una cirugía indicada. Revisamos tu documentación, definimos la vía legal y te acompañamos en todo el proceso.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contacto"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white text-slate-900 px-8 py-4 text-lg font-semibold transition-all hover:-translate-y-0.5"
                  >
                    Completar formulario de contacto
                    <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
                  </Link>
                  <a
                    href="https://wa.me/5491112345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
                  >
                    WhatsApp directo
                    <Phone size={20} />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
