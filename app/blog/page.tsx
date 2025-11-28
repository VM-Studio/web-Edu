'use client';

import Link from 'next/link';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

const blogPosts = [
  {
    slug: 'que-hacer-rechazo-cirugia-maxilofacial',
    title: '¿Qué hacer si tu obra social rechaza una cirugía maxilofacial?',
    excerpt: 'Te explicamos paso a paso qué hacer cuando tu obra social o prepaga rechaza la cobertura de una cirugía maxilofacial que tu médico indicó.',
    date: '2025-11-20',
    readTime: '5 min',
    category: 'Guías',
  },
  {
    slug: 'diferencia-cirugia-estetica-funcional',
    title: 'Diferencia entre cirugía estética y funcional en los reclamos de cobertura',
    excerpt: 'La diferencia entre una cirugía estética y una funcional es crucial para tu reclamo. Conocé cómo argumentar que tu cirugía es funcional.',
    date: '2025-11-15',
    readTime: '6 min',
    category: 'Conceptos',
  },
  {
    slug: 'como-funciona-amparo-salud-argentina',
    title: 'Cómo funciona un amparo de salud en Argentina para cirugías ortognáticas',
    excerpt: 'El amparo de salud es una herramienta legal rápida y efectiva. Te contamos cómo funciona, cuánto tarda y qué necesitás para iniciarlo.',
    date: '2025-11-10',
    readTime: '7 min',
    category: 'Legal',
  },
  {
    slug: 'documentos-necesarios-reclamo-cobertura',
    title: 'Qué documentos necesitás para reclamar cobertura a tu prepaga',
    excerpt: 'Una guía completa de toda la documentación que necesitás reunir para hacer un reclamo efectivo contra tu obra social o prepaga.',
    date: '2025-11-05',
    readTime: '4 min',
    category: 'Guías',
  },
  {
    slug: 'cobertura-mentoplastia-cuando-la-cubren',
    title: 'Cobertura de mentoplastia: cuándo la obra social debe cubrirla',
    excerpt: 'No toda mentoplastia es cosmética. Conocé en qué casos la obra social tiene la obligación legal de cubrir esta cirugía.',
    date: '2025-10-28',
    readTime: '5 min',
    category: 'Derechos',
  },
  {
    slug: 'derechos-paciente-rechazos-cobertura',
    title: 'Derechos del paciente frente a rechazos de cobertura',
    excerpt: 'La ley argentina protege tus derechos como paciente. Conocé qué hacer cuando tu obra social o prepaga te niega un tratamiento necesario.',
    date: '2025-10-20',
    readTime: '6 min',
    category: 'Derechos',
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Blog: Derecho a la Salud
              </h1>
              <p className="text-xl text-slate-200">
                Artículos educativos sobre tus derechos de cobertura de salud, amparos y reclamos contra obras sociales y prepagas.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Listado de artículos */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post, index) => (
                <FadeIn key={post.slug} delay={index * 0.1}>
                  <article className="bg-white rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-all overflow-hidden h-full flex flex-col">
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {post.category}
                        </span>
                        <div className="flex items-center text-slate-500 text-sm">
                          <Clock size={16} className="mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <h2 className="text-xl md:text-2xl font-bold mb-3 text-slate-900 hover:text-slate-700 transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>
                      
                      <p className="text-slate-600 mb-4 flex-1">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div className="flex items-center text-slate-500 text-sm">
                          <Calendar size={16} className="mr-2" />
                          {new Date(post.date).toLocaleDateString('es-AR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-slate-800 font-semibold hover:text-slate-900 transition-colors flex items-center"
                        >
                          Leer más
                          <ArrowRight size={18} className="ml-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                ¿Estás atravesando una situación similar?
              </h2>
              <p className="text-xl mb-8 text-slate-200">
                Si tu obra social o prepaga rechazó la cobertura de tu cirugía maxilofacial, ortognática o mentoplastia, podemos ayudarte.
              </p>
              <Link
                href="/contacto"
                className="inline-flex items-center bg-white text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-100 transition-all hover:scale-105 shadow-lg"
              >
                Contanos tu caso aquí
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
