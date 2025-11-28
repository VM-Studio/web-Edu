import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios Legales - Reclamos de Cobertura Cirugías Maxilofaciales | Buenos Aires',
  description: 'Abogados especializados en reclamos de cobertura para cirugías maxilofaciales, ortognáticas y mentoplastia. Amparos de salud contra obras sociales y prepagas en Buenos Aires.',
  keywords: ['reclamo cobertura cirugía maxilofacial', 'amparo salud Buenos Aires', 'cirugía ortognática obra social', 'mentoplastia prepaga', 'abogado obras sociales'],
};

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
