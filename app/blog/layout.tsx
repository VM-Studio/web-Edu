import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Derecho a la Salud y Reclamos de Cobertura | Estudio Legal',
  description: 'Artículos sobre tus derechos de cobertura de salud, cómo hacer amparos y reclamos contra obras sociales y prepagas por cirugías maxilofaciales.',
  keywords: ['amparo salud argentina', 'derechos paciente', 'reclamo obra social', 'cobertura cirugía', 'derecho a la salud'],
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
