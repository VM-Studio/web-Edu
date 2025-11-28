import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Aviso Legal | Estudio Legal',
  description: 'Información legal sobre el uso del sitio web y los servicios del estudio jurídico.',
};

export default function AvisoLegalPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
              Aviso Legal
            </h1>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 mt-8">1. Información General</h2>
              <p>
                Este sitio web es propiedad de <strong>[Nombre del Estudio Jurídico]</strong>, con domicilio en [Dirección], Ciudad Autónoma de Buenos Aires, Argentina.
              </p>
              <p>
                Matrícula profesional: CPACF T° XXX F° XXX
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">2. Objeto</h2>
              <p>
                El presente sitio web tiene como objetivo brindar información sobre los servicios legales que prestamos, especializados en reclamos de cobertura de cirugías maxilofaciales, ortognáticas y mentoplastia contra obras sociales y prepagas.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">3. Uso del sitio</h2>
              <p>
                El acceso y uso de este sitio web implica la aceptación de los términos y condiciones aquí establecidos. El usuario se compromete a:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Utilizar el sitio de forma lícita y conforme a la ley</li>
                <li>No realizar acciones que puedan dañar, inutilizar o sobrecargar el sitio</li>
                <li>No introducir virus o código malicioso</li>
                <li>No copiar o distribuir el contenido sin autorización</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">4. Propiedad Intelectual</h2>
              <p>
                Todos los contenidos de este sitio web, incluyendo textos, imágenes, diseños, logotipos y código fuente, son propiedad de [Nombre del Estudio Jurídico] o de terceros que han autorizado su uso, y están protegidos por las leyes de propiedad intelectual.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">5. Protección de Datos Personales</h2>
              <p>
                Los datos personales que se recopilen a través de este sitio web serán tratados conforme a nuestra Política de Privacidad y a la Ley 25.326 de Protección de Datos Personales de Argentina.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">6. Limitación de Responsabilidad</h2>
              <p>
                La información contenida en este sitio web tiene carácter informativo y no constituye asesoramiento legal específico. Para obtener asesoramiento sobre su caso particular, debe contactar directamente con nuestro estudio.
              </p>
              <p>
                No nos hacemos responsables por:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Interrupciones del servicio o errores técnicos</li>
                <li>Daños derivados del uso indebido del sitio</li>
                <li>Contenidos de sitios web de terceros enlazados</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">7. Modificaciones</h2>
              <p>
                Nos reservamos el derecho de modificar el contenido de este aviso legal en cualquier momento. Las modificaciones entrarán en vigor desde su publicación en el sitio web.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">8. Legislación Aplicable y Jurisdicción</h2>
              <p>
                Este aviso legal se rige por las leyes de la República Argentina. Para cualquier controversia derivada del uso de este sitio web, las partes se someten a la jurisdicción de los tribunales de la Ciudad Autónoma de Buenos Aires.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">9. Contacto</h2>
              <p>
                Para cualquier consulta sobre este aviso legal, puede contactarnos en:
              </p>
              <ul className="list-none space-y-2">
                <li><strong>Email:</strong> contacto@estudiojuridico.com</li>
                <li><strong>Teléfono:</strong> +54 11 1234-5678</li>
              </ul>

              <p className="text-sm text-gray-600 mt-8">
                Última actualización: Noviembre 2025
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
