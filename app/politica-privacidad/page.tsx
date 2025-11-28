import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Política de Privacidad | Estudio Legal',
  description: 'Información sobre cómo protegemos y utilizamos tus datos personales.',
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
              Política de Privacidad
            </h1>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p>
                En <strong>[Nombre del Estudio Jurídico]</strong> respetamos tu privacidad y nos comprometemos a proteger tus datos personales. Esta política explica cómo recopilamos, usamos y protegemos tu información personal de acuerdo con la Ley 25.326 de Protección de Datos Personales de Argentina.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">1. Responsable del Tratamiento</h2>
              <p>
                <strong>Responsable:</strong> [Nombre del Estudio Jurídico]<br />
                <strong>Domicilio:</strong> [Dirección completa], Ciudad Autónoma de Buenos Aires, Argentina<br />
                <strong>Email:</strong> contacto@estudiojuridico.com<br />
                <strong>Teléfono:</strong> +54 11 1234-5678
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">2. Datos que Recopilamos</h2>
              <p>
                Recopilamos los siguientes tipos de datos personales:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Datos de identificación:</strong> nombre, apellido, DNI</li>
                <li><strong>Datos de contacto:</strong> email, teléfono, dirección</li>
                <li><strong>Datos de salud:</strong> información sobre tu obra social/prepaga, tipo de cirugía, documentación médica que nos proporciones voluntariamente</li>
                <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">3. Finalidad del Tratamiento</h2>
              <p>
                Utilizamos tus datos personales para:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Responder a tus consultas y brindar asesoramiento legal</li>
                <li>Evaluar la viabilidad de tu caso</li>
                <li>Gestionar y representar tus intereses en reclamos legales</li>
                <li>Mantener comunicación contigo durante el proceso legal</li>
                <li>Cumplir con obligaciones legales y profesionales</li>
                <li>Mejorar nuestros servicios y la experiencia del usuario en el sitio web</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">4. Base Legal del Tratamiento</h2>
              <p>
                Tratamos tus datos personales basándonos en:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Tu consentimiento explícito:</strong> al completar el formulario de contacto</li>
                <li><strong>Ejecución de un contrato:</strong> para brindarte servicios legales</li>
                <li><strong>Obligación legal:</strong> cumplimiento de normativas profesionales y legales</li>
                <li><strong>Interés legítimo:</strong> defensa de tus derechos en procedimientos judiciales</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">5. Conservación de Datos</h2>
              <p>
                Conservamos tus datos personales durante el tiempo necesario para:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Brindar el servicio solicitado</li>
                <li>Cumplir con las obligaciones legales de conservación de documentación (según normativa vigente para profesionales del derecho)</li>
                <li>Defensa de potenciales reclamaciones</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">6. Destinatarios de los Datos</h2>
              <p>
                Tus datos personales pueden ser compartidos con:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Médicos especialistas que asesoran nuestros casos (bajo estricto secreto profesional)</li>
                <li>Tribunales, organismos judiciales y administrativos cuando sea legalmente requerido</li>
                <li>Proveedores de servicios tecnológicos (hosting, email) que actúan como encargados de tratamiento</li>
              </ul>
              <p>
                <strong>No vendemos ni cedemos tus datos a terceros con fines comerciales.</strong>
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">7. Seguridad de los Datos</h2>
              <p>
                Implementamos medidas de seguridad técnicas, organizativas y legales para proteger tus datos personales contra acceso no autorizado, pérdida, alteración o divulgación. Estas medidas incluyen:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cifrado de comunicaciones (SSL/TLS)</li>
                <li>Control de acceso a la información</li>
                <li>Políticas de confidencialidad y secreto profesional</li>
                <li>Copias de seguridad regulares</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">8. Tus Derechos</h2>
              <p>
                De acuerdo con la Ley 25.326, tenés derecho a:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Acceso:</strong> conocer qué datos personales tenemos sobre vos</li>
                <li><strong>Rectificación:</strong> corregir datos inexactos o incompletos</li>
                <li><strong>Supresión:</strong> solicitar la eliminación de tus datos (salvo obligaciones legales de conservación)</li>
                <li><strong>Oposición:</strong> oponerte al tratamiento de tus datos en determinadas circunstancias</li>
                <li><strong>Revocación del consentimiento:</strong> retirar tu consentimiento en cualquier momento</li>
              </ul>
              <p>
                Para ejercer estos derechos, podés contactarnos en: <strong>contacto@estudiojuridico.com</strong>
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">9. Cookies y Tecnologías Similares</h2>
              <p>
                Este sitio web puede utilizar cookies y tecnologías similares para:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Mejorar la funcionalidad del sitio</li>
                <li>Analizar el tráfico web (Google Analytics u otras herramientas)</li>
                <li>Recordar tus preferencias</li>
              </ul>
              <p>
                Podés configurar tu navegador para rechazar cookies, aunque esto podría afectar la funcionalidad del sitio.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">10. Menores de Edad</h2>
              <p>
                Este sitio web no está dirigido a menores de 18 años. No recopilamos intencionalmente datos personales de menores sin el consentimiento de sus padres o tutores legales.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">11. Modificaciones a esta Política</h2>
              <p>
                Nos reservamos el derecho de modificar esta política de privacidad. Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">12. Contacto</h2>
              <p>
                Si tenés preguntas sobre esta política de privacidad o sobre el tratamiento de tus datos personales, podés contactarnos:
              </p>
              <ul className="list-none space-y-2">
                <li><strong>Email:</strong> contacto@estudiojuridico.com</li>
                <li><strong>Teléfono:</strong> +54 11 1234-5678</li>
                <li><strong>Dirección:</strong> [Dirección completa], Buenos Aires, Argentina</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">13. Autoridad de Aplicación</h2>
              <p>
                La Agencia de Acceso a la Información Pública es la autoridad de aplicación de la Ley 25.326. Tenés derecho a dirigirte a la misma para presentar reclamos relacionados con el tratamiento de tus datos personales.
              </p>
              <p>
                <strong>Agencia de Acceso a la Información Pública</strong><br />
                Web: <a href="https://www.argentina.gob.ar/aaip" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 underline">www.argentina.gob.ar/aaip</a>
              </p>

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
