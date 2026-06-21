import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'sonner';
import { Toaster as HotToaster } from '@/components/ui/toaster';
import { Providers } from '@/components/providers';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AlquiMove RD | Alquila equipos de movilidad en República Dominicana',
  description:
    'Motos, scooters eléctricos, bicicletas, ATVs y más en toda la República Dominicana. Reserva en segundos, muévete a tu ritmo.',
  openGraph: {
    title: 'AlquiMove RD',
    description:
      'Alquiler de equipos de movilidad en República Dominicana para locales y turistas.',
    locale: 'es_DO',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={jakarta.variable} suppressHydrationWarning>
      <body className="font-sans min-h-screen bg-background text-foreground">
        <Providers>
          {children}
          <Toaster position="top-center" richColors />
          <HotToaster />
        </Providers>
      </body>
    </html>
  );
}
