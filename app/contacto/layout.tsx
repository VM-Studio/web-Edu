import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto - Consulta Gratuita | Abogado Cirugías Maxilofaciales Buenos Aires',
  description: 'Contactá a nuestro estudio legal especializado en reclamos de cobertura. Primera consulta gratuita. Respondemos en menos de 24 horas.',
  keywords: ['consulta abogado salud', 'contacto estudio juridico', 'abogado Buenos Aires', 'reclamo obra social'],
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
