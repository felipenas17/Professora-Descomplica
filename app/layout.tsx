import type {Metadata} from 'next';
import { Montserrat, Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-poppins',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'Professora Descomplica - Espaço Pedagógico',
  description: 'Reforço escolar personalizado e apoio educacional com metodologia humanizada.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${poppins.variable} ${montserrat.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="antialiased font-montserrat">
        {children}
      </body>
    </html>
  );
}
