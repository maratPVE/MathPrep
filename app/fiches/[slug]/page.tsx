import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, Lightbulb, CheckCircle } from 'lucide-react';
import { getFicheBySlug, fiches } from '@/data/fiches';
import MathBlock from '@/components/MathBlock';

export function generateStaticParams() {
  return fiches.map((f) => ({ slug: f.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const fiche = getFicheBySlug(params.slug);
  if (!fiche) return {};
  return {
    title: `${fiche.title} — BacMaths`,
    description: fiche.description,
  };
}

const difficultyColor = {
  facile: 'bg-green-100 text-green-700',
  moyen: 'bg-amber-100 text-amber-700',
  difficile: 'bg-red-100 text-red-700',
};

export default function FichePage({ params }: { params: { slug: string } }) {
  const fiche = getFicheBySlug(params.slug);
  if (!fiche) notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <Link href="/fiches" className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Retour aux fiches
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium">
            {fiche.chapter}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[fiche.difficulty]}`}>
            {fiche.difficulty.charAt(0).toUpperCase() + fiche.difficulty.slice(1)}
          </span>
          <span className="flex items-center gap-1 text-indigo-200 text-sm ml-auto">
            <Clock className="w-4 h-4" /> {fiche.duration} min
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{fiche.title}</h1>
        <p className="text-indigo-200 text-lg">{fiche.description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {fiche.tags.map((tag) => (
          <span key={tag} className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1">
            #{tag}
          </span>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {fiche.sections.map((section, idx) => (
          <section key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-500" />
                {section.title}
              </h2>
            </div>
            <div className="px-6 py-5 space-y-6">
              {/* Texte */}
              <p className="text-gray-700 leading-relaxed">{section.content}</p>

              {/* Formules */}
              {section.formulas && section.formulas.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Formules essentielles
                  </h3>
                  <div className="space-y-3">
                    {section.formulas.map((formula, i) => (
                      <div key={i} className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                        <div className="text-xs font-semibold text-indigo-500 uppercase tracking-wide mb-2">
                          {formula.label}
                        </div>
                        <div className="overflow-x-auto text-center">
                          <MathBlock latex={formula.latex} display className="my-1" />
                        </div>
                        {formula.note && (
                          <p className="text-xs text-indigo-600 mt-2 text-center italic">{formula.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exemples */}
              {section.examples && section.examples.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Exemples résolus
                  </h3>
                  <div className="space-y-4">
                    {section.examples.map((ex, i) => (
                      <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                        <div className="bg-amber-50 border-b border-amber-100 px-4 py-3">
                          <div className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">
                            {ex.title}
                          </div>
                          <p className="text-gray-800 text-sm font-medium">{ex.statement}</p>
                        </div>
                        <div className="px-4 py-3 bg-white">
                          <p className="text-gray-700 text-sm mb-2">{ex.solution}</p>
                          {ex.latex && (
                            <div className="bg-gray-50 rounded-lg p-3 overflow-x-auto text-center">
                              <MathBlock latex={ex.latex} display />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Points clés */}
              {section.keyPoints && section.keyPoints.length > 0 && (
                <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-green-700 uppercase tracking-wide mb-3">
                    <Lightbulb className="w-4 h-4" /> À retenir
                  </h3>
                  <ul className="space-y-2">
                    {section.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-green-800">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Navigation bas */}
      <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-between">
        <Link
          href="/fiches"
          className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium px-5 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Toutes les fiches
        </Link>
        <Link
          href="/quiz"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
        >
          Tester avec un quiz →
        </Link>
      </div>
    </main>
  );
}
