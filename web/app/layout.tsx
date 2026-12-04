import type { Metadata } from 'next';
import './globals.css';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ScrollFX from '@/components/ScrollFX';

export const metadata: Metadata = {
  title: 'Norte Circular — Economía circular para el Norte Grande',
  description:
    'Cooperativa de economía circular: gestión integral de residuos sólidos urbanos (RSU) y desarrollo agropecuario en el Norte Grande argentino. Transformamos residuos en recursos con trazabilidad.',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  openGraph: {
    title: 'Norte Circular',
    description: 'Transformamos residuos en recursos para el Norte Grande.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <NavBar />
        <main>{children}</main>
        <Footer />
        <ScrollFX />
      </body>
    </html>
  );
}
