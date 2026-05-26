import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, HelpCircle } from 'lucide-react';
import { getQuizBySlug, quizzes } from '@/data/quiz';
import QuizEngine from '@/components/QuizEngine';

export function generateStaticParams() {
  return quizzes.map((q) => ({ slug: q.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = getQuizBySlug(params.slug);
  if (!quiz) return {};
  return {
    title: `${quiz.title} — BacMaths`,
    description: quiz.description,
  };
}

const difficultyColor = {
  facile: 'bg-green-100 text-green-700',
  moyen: 'bg-amber-100 text-amber-700',
  difficile: 'bg-red-100 text-red-700',
};

export default function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = getQuizBySlug(params.slug);
  if (!quiz) notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <Link href="/quiz" className="inline-flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Retour aux quiz
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-2xl p-6 text-white mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="bg-white/20 rounded-full px-3 py-1 text-sm font-medium">{quiz.chapter}</span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[quiz.difficulty]}`}>
            {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold mb-2">{quiz.title}</h1>
        <p className="text-violet-200 mb-4">{quiz.description}</p>
        <div className="flex items-center gap-4 text-sm text-violet-200">
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" /> {quiz.questions.length} questions
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> ~{quiz.duration} min
          </span>
        </div>
      </div>

      <QuizEngine quiz={quiz} />
    </main>
  );
}
