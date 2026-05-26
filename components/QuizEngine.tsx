'use client';
import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, ArrowRight, Trophy, RotateCcw, Home } from 'lucide-react';
import Link from 'next/link';
import type { Quiz } from '@/lib/types';
import { saveResult } from '@/lib/stats';
import MathBlock from './MathBlock';

type Phase = 'question' | 'feedback' | 'result';

interface State {
  current: number;
  selected: number | null;
  scores: boolean[];
  phase: Phase;
}

export default function QuizEngine({ quiz }: { quiz: Quiz }) {
  const [state, setState] = useState<State>({
    current: 0,
    selected: null,
    scores: [],
    phase: 'question',
  });

  const q = quiz.questions[state.current];
  const total = quiz.questions.length;
  const finalScore = state.scores.filter(Boolean).length;
  const pct = Math.round((finalScore / total) * 100);

  useEffect(() => {
    if (state.phase === 'result') {
      saveResult({
        quizSlug: quiz.slug,
        quizTitle: quiz.title,
        chapter: quiz.chapter,
        score: finalScore,
        total,
        date: new Date().toISOString(),
      });
    }
  }, [state.phase]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleSelect(idx: number) {
    if (state.phase !== 'question') return;
    setState((s) => ({ ...s, selected: idx, phase: 'feedback' }));
  }

  function handleNext() {
    const isCorrect = state.selected === q.correct;
    const newScores = [...state.scores, isCorrect];
    if (state.current + 1 >= total) {
      setState((s) => ({ ...s, scores: newScores, phase: 'result' }));
    } else {
      setState((s) => ({
        ...s,
        current: s.current + 1,
        selected: null,
        scores: newScores,
        phase: 'question',
      }));
    }
  }

  function handleRestart() {
    setState({ current: 0, selected: null, scores: [], phase: 'question' });
  }

  if (state.phase === 'result') {
    return <ResultScreen score={finalScore} total={total} pct={pct} quizSlug={quiz.slug} onRestart={handleRestart} />;
  }

  const progress = ((state.current) / total) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Question {state.current + 1} / {total}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
        <p className="text-lg font-medium text-gray-900 mb-3 leading-relaxed">{q.question}</p>
        {q.latex && (
          <div className="bg-indigo-50 rounded-xl p-4 mb-4 text-center overflow-x-auto">
            <MathBlock latex={q.latex} display />
          </div>
        )}

        <div className="space-y-3 mt-4">
          {q.options.map((opt, i) => {
            let cls = 'w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ';
            if (state.phase === 'question') {
              cls += 'border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer';
            } else if (i === q.correct) {
              cls += 'border-green-500 bg-green-50 text-green-800';
            } else if (i === state.selected) {
              cls += 'border-red-400 bg-red-50 text-red-800';
            } else {
              cls += 'border-gray-200 text-gray-400';
            }

            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)}>
                <span className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0
                    border-current">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                  {state.phase === 'feedback' && i === q.correct && (
                    <CheckCircle className="w-5 h-5 text-green-500 ml-auto shrink-0" />
                  )}
                  {state.phase === 'feedback' && i === state.selected && i !== q.correct && (
                    <XCircle className="w-5 h-5 text-red-500 ml-auto shrink-0" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {state.phase === 'feedback' && (
        <div className={`rounded-xl p-4 mb-4 border ${
          state.selected === q.correct
            ? 'bg-green-50 border-green-200'
            : 'bg-red-50 border-red-200'
        }`}>
          <p className={`font-semibold mb-1 ${state.selected === q.correct ? 'text-green-800' : 'text-red-800'}`}>
            {state.selected === q.correct ? '✓ Bonne réponse !' : '✗ Ce n\'est pas la bonne réponse'}
          </p>
          <p className="text-sm text-gray-700">{q.explanation}</p>
          {q.explanationLatex && (
            <div className="mt-2 overflow-x-auto">
              <MathBlock latex={q.explanationLatex} display />
            </div>
          )}
        </div>
      )}

      {state.phase === 'feedback' && (
        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          {state.current + 1 < total ? (
            <><ArrowRight className="w-5 h-5" /> Question suivante</>
          ) : (
            <><Trophy className="w-5 h-5" /> Voir mes résultats</>
          )}
        </button>
      )}
    </div>
  );
}

function ResultScreen({
  score, total, pct, onRestart,
}: {
  score: number; total: number; pct: number; quizSlug: string; onRestart: () => void;
}) {
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '💪';
  const msg =
    pct >= 80
      ? 'Excellent travail ! Tu maîtrises ce chapitre.'
      : pct >= 60
      ? 'Bon résultat ! Quelques points à consolider.'
      : 'Continue les révisions, tu vas y arriver !';

  return (
    <div className="max-w-md mx-auto text-center">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="text-6xl mb-4">{emoji}</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          {score} / {total}
        </h2>
        <div className="text-4xl font-extrabold text-indigo-600 mb-3">{pct}%</div>
        <p className="text-gray-600 mb-6">{msg}</p>

        <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-amber-500' : 'bg-red-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={onRestart}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Recommencer
          </button>
          <Link
            href="/quiz"
            className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
          >
            <Home className="w-4 h-4" /> Autres quiz
          </Link>
          <Link
            href="/statistiques"
            className="text-sm text-indigo-600 hover:underline"
          >
            Voir mes statistiques →
          </Link>
        </div>
      </div>
    </div>
  );
}
