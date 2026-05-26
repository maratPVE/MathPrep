'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BarChart2, Trophy, Target, TrendingUp, Trash2, Brain, BookOpen } from 'lucide-react';
import { getResults, getStatsByChapter, clearResults } from '@/lib/stats';
import type { QuizResult } from '@/lib/types';

export default function StatsPage() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [stats, setStats] = useState<Record<string, { attempts: number; avgScore: number; bestScore: number }>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setResults(getResults());
    setStats(getStatsByChapter());
  }, []);

  function handleClear() {
    if (confirm('Effacer tout l\'historique de quiz ?')) {
      clearResults();
      setResults([]);
      setStats({});
    }
  }

  if (!mounted) return null;

  const totalAttempts = results.length;
  const overallAvg = totalAttempts
    ? Math.round(results.reduce((acc, r) => acc + (r.score / r.total) * 100, 0) / totalAttempts)
    : 0;
  const best = results.reduce((max, r) => Math.max(max, Math.round((r.score / r.total) * 100)), 0);

  const chapterEntries = Object.entries(stats);

  if (totalAttempts === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium mb-2">
            <BarChart2 className="w-4 h-4" />
            Mes statistiques
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Suivi de progression</h1>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-700 mb-2">Aucun quiz complété</h2>
          <p className="text-gray-500 mb-6">Fais ton premier quiz pour voir ta progression ici.</p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <Brain className="w-5 h-5" /> Faire un quiz
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium mb-2">
            <BarChart2 className="w-4 h-4" />
            Mes statistiques
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Suivi de progression</h1>
        </div>
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-3 py-2 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Effacer l&apos;historique
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Target, label: 'Quiz complétés', value: totalAttempts, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { icon: TrendingUp, label: 'Score moyen', value: `${overallAvg}%`, color: 'text-violet-600', bg: 'bg-violet-50' },
          { icon: Trophy, label: 'Meilleur score', value: `${best}%`, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
            <div className={`text-3xl font-extrabold ${card.color}`}>{card.value}</div>
            <div className="text-sm text-gray-500 mt-1">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Per chapter */}
      {chapterEntries.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
          <h2 className="font-bold text-gray-900 text-lg mb-5">Résultats par chapitre</h2>
          <div className="space-y-4">
            {chapterEntries
              .sort((a, b) => a[1].avgScore - b[1].avgScore)
              .map(([chapter, s]) => (
                <div key={chapter}>
                  <div className="flex items-center justify-between mb-1.5 text-sm">
                    <span className="font-medium text-gray-800">{chapter}</span>
                    <div className="flex items-center gap-3 text-gray-500 text-xs">
                      <span>{s.attempts} tentative{s.attempts > 1 ? 's' : ''}</span>
                      <span className="font-semibold text-gray-900">{s.avgScore}% moy.</span>
                      <span className="text-amber-600 font-semibold">{s.bestScore}% max</span>
                    </div>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        s.avgScore >= 80 ? 'bg-green-500' : s.avgScore >= 60 ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${s.avgScore}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {chapterEntries.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mb-8">
          <h2 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-500" /> Recommandations
          </h2>
          {chapterEntries.filter(([, s]) => s.avgScore < 70).length > 0 ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-3">
                Ces chapitres méritent plus d&apos;attention :
              </p>
              {chapterEntries
                .filter(([, s]) => s.avgScore < 70)
                .sort((a, b) => a[1].avgScore - b[1].avgScore)
                .map(([chapter, s]) => (
                  <div key={chapter} className="flex items-center justify-between bg-white rounded-xl p-3 text-sm">
                    <span className="font-medium text-gray-800">{chapter} — {s.avgScore}% de moyenne</span>
                    <div className="flex gap-2">
                      <Link href="/fiches" className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-semibold">
                        <BookOpen className="w-3.5 h-3.5" /> Fiche
                      </Link>
                      <Link href="/quiz" className="flex items-center gap-1 text-violet-600 hover:text-violet-800 text-xs font-semibold">
                        <Brain className="w-3.5 h-3.5" /> Quiz
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-sm text-green-700 font-medium">
              Super travail ! Tous tes chapitres sont au-dessus de 70%. Continue comme ça !
            </p>
          )}
        </div>
      )}

      {/* Recent history */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Historique récent</h2>
        <div className="space-y-2">
          {results.slice(0, 10).map((r, i) => {
            const pct = Math.round((r.score / r.total) * 100);
            return (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 text-sm">
                <div>
                  <span className="font-medium text-gray-800">{r.quizTitle}</span>
                  <span className="text-gray-400 ml-2 text-xs">{new Date(r.date).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-xs">{r.score}/{r.total}</span>
                  <span className={`font-bold text-sm ${pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                    {pct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
