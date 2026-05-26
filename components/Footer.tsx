import Link from 'next/link';
import { BookOpen, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-24">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              BacMaths
            </div>
            <p className="text-sm leading-relaxed">
              Plateforme open-learning gratuite pour préparer le Baccalauréat de Mathématiques.
              Créée par Egor Krichko dans le cadre du projet Ingénieur Citoyen — CESI 2025.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Ressources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/fiches" className="hover:text-white transition-colors">Fiches de révision</Link></li>
              <li><Link href="/quiz" className="hover:text-white transition-colors">Quiz interactifs</Link></li>
              <li><Link href="/methodologie" className="hover:text-white transition-colors">Guide méthodologie</Link></li>
              <li><Link href="/statistiques" className="hover:text-white transition-colors">Mes statistiques</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Projet</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/soutien" className="hover:text-white transition-colors">Soutien bénévole</Link></li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Source
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2025 BacMaths — Libre et Gratuit, sous licence MIT</p>
          <p className="flex items-center gap-1">
            Fait avec <Heart className="w-3 h-3 text-red-400" /> pour l&apos;égalité des chances
          </p>
        </div>
      </div>
    </footer>
  );
}
