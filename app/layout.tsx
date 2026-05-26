import type { Metadata } from 'next';
import './globals.css';
import 'katex/dist/katex.min.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'BacMaths — Prépare ton Bac Maths gratuitement',
  description:
    'Plateforme open-learning gratuite pour préparer le Baccalauréat de Mathématiques. Fiches de révision, quiz interactifs et guide de méthodologie.',
  keywords: 'bac maths, révision maths, terminale, quiz maths, fiches révision, baccalauréat',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased flex flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
