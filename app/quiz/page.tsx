import Link from 'next/link';
import { Brain, Clock, HelpCircle, ChevronRight } from 'lucide-react';
import { quizzes } from '@/data/quiz';

export const metadata = {
  title: 'Quiz interactifs — BacMaths',
  description: 'Quiz de préparation au Bac Maths avec corrections détaillées.',
};

const difficultyColor = {
  facile: 'bg-green-100 text-green-700',
  moyen: 'bg-amber-100 text-amber-700',
  difficile: 'bg-red-100 text-red-700',
};

const difficultyBar = {
  facile: 'w-1/3 bg-green-400',
  moyen: 'w-2/3 bg-amber-400',
  difficile: 'w-full bg-red-400',
};

export default function QuizListPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-violet-600 text-sm font-medium mb-2">
          <Brain className="w-4 h-4" />
          Quiz interactifs
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          Teste tes connaissances
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl">
          {quizzes.length} quiz disponibles. Correction immédiate avec explications complètes après chaque réponse.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {quizzes.map((quiz) => (
          <Link
            key={quiz.slug}
            href={`/quiz/${quiz.slug}`}
            className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-violet-200 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
                <Brain className="w-5 h-5 text-violet-600" />
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[quiz.difficulty]}`}>
                {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
              </span>
            </div>

            <h2 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-violet-700 transition-colors">
              {quiz.title}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{quiz.description}</p>

            {/* Barre difficulté */}
            <div className="h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
              <div className={`h-full rounded-full ${difficultyBar[quiz.difficulty]}`} />
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  {quiz.questions.length} questions
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {quiz.duration} min
                </span>
              </div>
              <div className="flex items-center gap-0.5 text-violet-500 font-semibold group-hover:gap-1 transition-all">
                Commencer <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 bg-violet-50 border border-violet-100 rounded-2xl p-6 text-center">
        <Brain className="w-8 h-8 text-violet-500 mx-auto mb-3" />
        <h3 className="font-bold text-gray-900 mb-2">Comment fonctionnent les quiz ?</h3>
        <p className="text-gray-600 text-sm max-w-md mx-auto">
          Réponds à chaque question — tu obtiens la correction immédiatement avec une explication.
          Ton score est enregistré automatiquement pour suivre ta progression.
        </p>
      </div>
    </main>
  );
}
