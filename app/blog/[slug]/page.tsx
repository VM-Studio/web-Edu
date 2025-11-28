'use client';

import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function BlogArticle() {
  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-slate-50 py-4">
        <div className="container mx-auto px-4">
          <Link href="/blog" className="text-slate-700 hover:text-slate-900 flex items-center">
            <ArrowLeft size={18} className="mr-2" />
            Volver al blog
          </Link>
        </div>
      </section>

      {/* Article */}
      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <div className="mb-8">
                <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Guías
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
                ¿Qué hacer si tu obra social rechaza una cirugía maxilofacial?
              </h1>

              <div className="flex items-center gap-6 mb-8 text-slate-600">
                <div className="flex items-center">
                  <Calendar size={18} className="mr-2" />
                  20 de noviembre, 2025
                </div>
                <div className="flex items-center">
                  <Clock size={18} className="mr-2" />
                  5 min de lectura
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="prose prose-lg max-w-none">
                <h2>El problema real que enfrentan miles de pacientes</h2>
                <p>
                  Recibir el rechazo de tu obra social o prepaga cuando tu médico ya indicó una cirugía maxilofacial es una situación frustrante y estresante. Te encontrás con una necesidad médica real, un profesional que respalda el tratamiento, y de repente una carta o email que dice &ldquo;no autorizamos la cobertura&rdquo;.
                </p>
                <p>
                  Lo primero que necesitás saber es esto: <strong>no estás solo y tenés derechos concretos</strong>.
                </p>

                <h2>¿Por qué rechazan las cirugías maxilofaciales?</h2>
                <p>
                  El argumento más común es clasificar la cirugía como &ldquo;estética&rdquo;. Las obras sociales y prepagas intentan evitar costos elevados alegando que el procedimiento no es médicamente necesario, sino cosmético.
                </p>
                <p>
                  Sin embargo, la realidad es que las cirugías maxilofaciales suelen ser <strong>funcionales</strong>, indicadas para corregir:
                </p>
                <ul>
                  <li>Problemas de masticación</li>
                  <li>Dificultades respiratorias</li>
                  <li>Dolor crónico en la articulación temporomandibular (ATM)</li>
                  <li>Malformaciones que afectan la calidad de vida</li>
                  <li>Fracturas o traumas faciales</li>
                </ul>

                <h2>Paso 1: Reuní toda la documentación</h2>
                <p>
                  Antes de iniciar cualquier reclamo, necesitás tener en orden:
                </p>
                <ul>
                  <li><strong>La indicación médica completa:</strong> Con el diagnóstico, la descripción de la cirugía propuesta y la fundamentación de por qué es necesaria.</li>
                  <li><strong>Estudios complementarios:</strong> Radiografías, tomografías, resonancias, análisis de laboratorio.</li>
                  <li><strong>El rechazo o negativa de la obra social:</strong> Por escrito (email, carta documento, notificación formal).</li>
                  <li><strong>Tu plan de cobertura:</strong> El contrato o las condiciones de tu obra social o prepaga.</li>
                </ul>

                <h2>Paso 2: Enviá un reclamo formal</h2>
                <p>
                  Podés hacer un reclamo administrativo previo dirigido a la obra social. Esto debe ser por escrito, claro y con toda la documentación adjunta.
                </p>
                <p>
                  Es importante que este reclamo esté bien fundamentado, citando:
                </p>
                <ul>
                  <li>La Ley 26.682 de Medicina Prepaga (si corresponde)</li>
                  <li>La Ley 24.754 de Cobertura Médica</li>
                  <li>Los derechos del paciente (Ley 26.529)</li>
                  <li>Las Resoluciones de la Superintendencia de Servicios de Salud</li>
                </ul>

                <h2>Paso 3: El amparo de salud</h2>
                <p>
                  Si el reclamo administrativo no prospera (o si el caso es urgente), el siguiente paso es iniciar un <strong>amparo de salud</strong>. Esta es una acción judicial rápida, diseñada específicamente para estos casos.
                </p>
                <p>
                  El amparo permite:
                </p>
                <ul>
                  <li>Obtener una resolución en tiempos más cortos que un juicio ordinario (generalmente entre 30 y 60 días)</li>
                  <li>Solicitar medidas cautelares para obligar a la obra social a cubrir mientras se resuelve el caso</li>
                  <li>Hacer valer tus derechos constitucionales a la salud</li>
                </ul>

                <h2>¿Necesitás ayuda legal especializada?</h2>
                <p>
                  La realidad es que enfrentarte solo a una obra social o prepaga puede ser abrumador. Ellos tienen equipos legales permanentes que conocen todos los resquicios para demorar y rechazar coberturas.
                </p>
                <p>
                  Un abogado especializado en derecho a la salud:
                </p>
                <ul>
                  <li>Evalúa tu caso sin costo inicial</li>
                  <li>Prepara toda la documentación legal necesaria</li>
                  <li>Fundamenta el reclamo con argumentos médicos y jurídicos sólidos</li>
                  <li>Representa tus intereses ante la justicia</li>
                  <li>Agiliza los tiempos y aumenta las chances de éxito</li>
                </ul>

                <h2>Conclusión: No te rindas</h2>
                <p>
                  Que tu obra social haya rechazado la cobertura no significa que el caso esté perdido. La ley argentina protege el derecho a la salud y existen mecanismos legales efectivos para hacer valer tus derechos.
                </p>
                <p>
                  Si estás en esta situación, <strong>no esperes más</strong>. Cada día que pasa puede complicar tu estado de salud y prolongar tu sufrimiento.
                </p>
              </div>
            </FadeIn>

            {/* CTA */}
            <FadeIn delay={0.2}>
              <div className="mt-12 bg-slate-50 p-8 rounded-lg border-l-4 border-slate-700">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  ¿Te rechazaron la cobertura de tu cirugía?
                </h3>
                <p className="text-slate-600 mb-6">
                  Contanos tu caso y te respondemos en menos de 24 horas con un análisis gratuito de tu situación.
                </p>
                <Link
                  href="/contacto"
                  className="inline-block bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                >
                  Consultar mi caso ahora
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </article>
    </>
  );
}
