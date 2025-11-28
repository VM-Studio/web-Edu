import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '¡Gracias por tu Consulta! | Estudio Legal',
  description: 'Recibimos tu consulta. Un abogado especialista te responderá en menos de 24 horas.',
};

export default function GraciasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
