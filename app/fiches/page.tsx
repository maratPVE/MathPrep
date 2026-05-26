import Link from 'next/link';
import { BookOpen, Clock, ChevronRight, Filter } from 'lucide-react';
import { fiches } from '@/data/fiches';

const difficultyColor = {
  facile: 'bg-green-100 text-green-700',
  moyen: 'bg-amber-100 text-amber-700',
  difficile: 'bg-red-100 text-red-700',
};

export const metadata = {
  title: 'Fiches de révision — BacMaths',
  description: 'Fiches de révision complètes pour le Bac Maths — cours, formules et exemples.',
};

export default function FichesPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium mb-2">
          <BookOpen className="w-4 h-4" />
          Fiches de révision
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          Cours et formules essentielles
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl">
          {fiches.length} fiches complètes couvrant l&apos;intégralité du programme de Terminale Spécialité Maths.
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Filter className="w-4 h-4" />
        <span>{fiches.length} chapitres disponibles</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {fiches.map((fiche) => (
          <Link
            key={fiche.slug}
            href={`/fiches/${fiche.slug}`}
            className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-indigo-600" />
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[fiche.difficulty]}`}>
                {fiche.difficulty.charAt(0).toUpperCase() + fiche.difficulty.slice(1)}
              </span>
            </div>

            <h2 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-indigo-700 transition-colors">
              {fiche.title}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{fiche.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {fiche.duration} min de lecture
              </div>
              <div className="flex items-center gap-0.5 text-indigo-500 font-semibold group-hover:gap-1 transition-all">
                Lire <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
