import Link from 'next/link';
import { BookOpen, Brain, Smile, Users, ArrowRight, CheckCircle, Star } from 'lucide-react';
import { fiches } from '@/data/fiches';
import { quizzes } from '@/data/quiz';

const features = [
  {
    icon: BookOpen,
    title: 'Fiches de révision',
    desc: 'Cours complets avec formules et exemples résolus pour chaque chapitre du programme.',
    href: '/fiches',
    color: 'bg-indigo-50 text-indigo-600',
    cta: 'Voir les fiches',
  },
  {
    icon: Brain,
    title: 'Quiz interactifs',
    desc: 'Entraîne-toi avec des questions typiques du Bac. Correction immédiate et explications détaillées.',
    href: '/quiz',
    color: 'bg-violet-50 text-violet-600',
    cta: 'Faire un quiz',
  },
  {
    icon: Smile,
    title: 'Gestion du stress',
    desc: 'Techniques éprouvées pour organiser ton travail, gérer le stress et performer le jour J.',
    href: '/methodologie',
    color: 'bg-amber-50 text-amber-600',
    cta: 'Lire le guide',
  },
  {
    icon: Users,
    title: 'Soutien bénévole',
    desc: 'Tu bloques sur un concept ? Demande de l\'aide à un étudiant bénévole — gratuit et sans engagement.',
    href: '/soutien',
    color: 'bg-green-50 text-green-600',
    cta: 'Demander de l\'aide',
  },
];

const steps = [
  { num: '1', title: 'Consulte les fiches', desc: 'Lis le cours du chapitre qui te pose problème.' },
  { num: '2', title: 'Teste tes connaissances', desc: 'Lance un quiz pour repérer tes lacunes.' },
  { num: '3', title: 'Analyse tes stats', desc: 'Identifie les chapitres à consolider.' },
  { num: '4', title: 'Obtiens de l\'aide', desc: 'Contacte un bénévole si tu as besoin d\'un coup de pouce.' },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900 text-white">
        <div className="absolute inset-0 opacity-10 select-none pointer-events-none">
          <div className="absolute top-10 left-10 text-8xl font-serif">∑</div>
          <div className="absolute top-20 right-20 text-6xl font-serif">∫</div>
          <div className="absolute bottom-20 left-1/3 text-7xl font-serif">π</div>
          <div className="absolute bottom-10 right-10 text-5xl font-serif">∞</div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
              <Star className="w-4 h-4 text-amber-400" />
              <span>100% Gratuit — Open Source — Sans inscription</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Réussis ton{' '}
              <span className="text-amber-400">Bac Maths</span>
            </h1>
            <p className="text-xl text-indigo-200 leading-relaxed mb-8 max-w-2xl">
              Fiches de révision complètes, quiz interactifs et guide de méthodologie.
              Une plateforme libre créée par un étudiant ingénieur pour l&apos;égalité des chances.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/fiches"
                className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold px-6 py-3 rounded-xl transition-colors shadow-lg"
              >
                Commencer à réviser <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/quiz"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Faire un quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: `${fiches.length}`, label: 'Fiches de cours' },
              { value: `${quizzes.length}`, label: 'Quiz disponibles' },
              { value: `${quizzes.reduce((acc, q) => acc + q.questions.length, 0)}+`, label: 'Questions' },
              { value: '100%', label: 'Gratuit' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-indigo-700">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Tout ce dont tu as besoin</h2>
        <p className="text-center text-gray-500 mb-12">Une plateforme complète pour aborder le Bac Maths sereinement</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div key={f.href} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{f.desc}</p>
              <Link
                href={f.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                {f.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Comment ça marche ?</h2>
          <p className="text-center text-gray-500 mb-12">4 étapes simples pour progresser efficacement</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="relative z-10 w-16 h-16 rounded-full bg-indigo-600 text-white text-xl font-extrabold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
                  {step.num}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapitres couverts */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Chapitres couverts</h2>
        <p className="text-center text-gray-500 mb-10">Programme complet Terminale — spécialité Mathématiques</p>
        <div className="flex flex-wrap justify-center gap-3">
          {fiches.map((f) => (
            <Link
              key={f.slug}
              href={`/fiches/${f.slug}`}
              className="flex items-center gap-2 bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4 text-green-500" />
              {f.chapter}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à réviser ?</h2>
          <p className="text-indigo-200 mb-8 text-lg">Commence maintenant — aucun compte requis, tout est gratuit.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/fiches"
              className="flex items-center gap-2 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow"
            >
              <BookOpen className="w-5 h-5" /> Lire les fiches
            </Link>
            <Link
              href="/quiz"
              className="flex items-center gap-2 bg-indigo-600 border border-white/30 hover:bg-indigo-500 font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <Brain className="w-5 h-5" /> Faire un quiz
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
