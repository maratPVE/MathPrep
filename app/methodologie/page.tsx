import { Smile, Calendar, Brain, Zap, CheckCircle, Clock } from 'lucide-react';

export const metadata = {
  title: 'Méthodologie & Gestion du stress — BacMaths',
  description: 'Guide complet pour organiser ses révisions et gérer le stress du Bac.',
};

const sections = [
  {
    icon: Calendar,
    color: 'bg-blue-50 text-blue-600',
    borderColor: 'border-blue-100',
    title: 'Planifier ses révisions',
    subtitle: 'Organisation et planning',
    content: [
      {
        heading: 'La méthode du planning hebdomadaire',
        text: 'Divise ton temps de révision en blocs de 45-50 minutes séparés par des pauses de 10 minutes. Planifie à l\'avance les chapitres à revoir chaque jour. Alterne entre les chapitres difficiles et plus faciles pour maintenir ta motivation.',
        tips: [
          'Commence par les chapitres les plus difficiles quand tu es frais',
          'Prévois des sessions de révision courtes et régulières plutôt que de longues séances épisodiques',
          'Note tes objectifs quotidiens la veille — ça structure ta journée',
          'Alloue 60% du temps aux exercices et 40% au cours',
        ],
      },
      {
        heading: 'Répartition type pour le Bac Maths',
        text: 'Avec 6 semaines avant le Bac, voici comment répartir ton travail intelligemment :',
        schedule: [
          { period: 'Semaines 1-2', task: 'Révision de tous les chapitres (cours + formules clés)' },
          { period: 'Semaines 3-4', task: 'Exercices et annales par chapitre' },
          { period: 'Semaine 5', task: 'Sujets complets en conditions d\'examen' },
          { period: 'Semaine 6', task: 'Consolidation des lacunes + révision légère' },
        ],
      },
    ],
  },
  {
    icon: Smile,
    color: 'bg-green-50 text-green-600',
    borderColor: 'border-green-100',
    title: 'Gérer le stress',
    subtitle: 'Techniques éprouvées',
    content: [
      {
        heading: 'Comprendre le stress de l\'examen',
        text: 'Un niveau modéré de stress est normal et même bénéfique — il améliore la concentration. C\'est le stress excessif qui nuit. La clé est de ne pas lutter contre le stress mais de le canaliser.',
        tips: [
          'Identifie tes déclencheurs de stress (manque de préparation, peur de l\'échec…)',
          'Le stress diminue avec la préparation — la meilleure technique anti-stress c\'est travailler',
          'Évite de comparer ta préparation à celle des autres',
          'Rappelle-toi tes réussites passées pour construire ta confiance',
        ],
      },
      {
        heading: 'Techniques de respiration et de relaxation',
        text: 'En cas de stress aigu (avant ou pendant l\'examen), ces techniques fonctionnent immédiatement :',
        techniques: [
          {
            name: 'Respiration 4-7-8',
            desc: 'Inspire 4 secondes, retiens 7 secondes, expire 8 secondes. Répète 3 fois.',
          },
          {
            name: 'Cohérence cardiaque',
            desc: '5 minutes : inspire 5 sec, expire 5 sec. Pratique 3 fois par jour.',
          },
          {
            name: 'La technique STOP',
            desc: 'S — Stop. T — Take a breath (respire). O — Observe tes pensées sans jugement. P — Proceed (continue).',
          },
        ],
      },
    ],
  },
  {
    icon: Brain,
    color: 'bg-purple-50 text-purple-600',
    borderColor: 'border-purple-100',
    title: 'Techniques de mémorisation',
    subtitle: 'Apprendre plus efficacement',
    content: [
      {
        heading: 'La répétition espacée',
        text: 'Au lieu de tout réviser d\'un coup, revois la matière à intervalles croissants : 1 jour après, puis 3 jours, 1 semaine, 2 semaines. Ton cerveau consolide l\'information à chaque rappel.',
        tips: [
          'Fais des petits contrôles réguliers de tes formules (flash cards)',
          'Récite les formules à voix haute ou écris-les sans regarder le cours',
          'Utilise les quiz de cette plateforme pour tester tes rappels',
          'Revois toujours une fiche avant de faire les exercices du chapitre correspondant',
        ],
      },
      {
        heading: 'Mémoriser les formules de maths',
        text: 'Les formules mathématiques s\'ancrent mieux quand on les comprend plutôt que de les apprendre bêtement par cœur :',
        tips: [
          'Pour chaque formule, sache la démontrer ou au moins l\'expliquer intuitivement',
          'Crée des fiches-résumé avec une formule par ligne — relis-les chaque matin',
          'Groupe les formules similaires (dérivées usuelles, primitives usuelles…)',
          'La nuit avant l\'examen, relis tes fiches — ne travaille pas de nouveaux exercices',
        ],
      },
    ],
  },
  {
    icon: Zap,
    color: 'bg-amber-50 text-amber-600',
    borderColor: 'border-amber-100',
    title: 'Le jour de l\'examen',
    subtitle: 'Stratégie et performance',
    content: [
      {
        heading: 'La veille de l\'examen',
        text: 'La préparation du jour J commence la veille. Ne travaille pas plus de 2 heures — tu ne peux pas tout réviser à la dernière minute.',
        tips: [
          'Prépare ton matériel la veille (calculatrice, compas, règle, stylos)',
          'Couche-toi à une heure raisonnable — le sommeil consolide la mémoire',
          'Mange équilibré, hydrate-toi bien',
          'Évite les longues conversations stressantes avec d\'autres élèves le matin',
        ],
      },
      {
        heading: 'Pendant l\'examen — Stratégie de gestion du temps',
        text: 'Le Bac Maths dure 4 heures. Une bonne stratégie de gestion du temps peut faire gagner plusieurs points :',
        schedule: [
          { period: '0 — 5 min', task: 'Lire l\'intégralité du sujet. Identifier les exercices accessibles.' },
          { period: '5 min — 3h', task: 'Résoudre dans l\'ordre : commence par les exercices que tu maîtrises.' },
          { period: 'Dernières 45 min', task: 'Revenir sur les parties incomplètes. Vérifier les calculs.' },
          { period: 'Dernières 15 min', task: 'Relecture finale, vérification de la présentation.' },
        ],
      },
      {
        heading: 'Si tu bloques',
        text: 'Il est normal de bloquer sur une question. Voici quoi faire :',
        tips: [
          'Passe à la question suivante et reviens plus tard — ne reste pas bloqué',
          'Écris ce que tu sais même si tu ne finishes pas — ça peut rapporter des points',
          'Relis l\'énoncé lentement — la réponse est souvent implicitement donnée',
          'Vérifie tes unités et la cohérence des résultats',
        ],
      },
    ],
  },
];

export default function MethodologiePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-amber-600 text-sm font-medium mb-2">
          <Smile className="w-4 h-4" />
          Guide méthodologie
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          Réussir avec méthode
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl">
          Organiser son travail, gérer le stress et optimiser ses révisions — le guide complet pour aborder le Bac Maths avec sérénité.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section, si) => (
          <div key={si} className={`bg-white rounded-2xl border ${section.borderColor} shadow-sm overflow-hidden`}>
            <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${section.color}`}>
                <section.icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                <p className="text-sm text-gray-500">{section.subtitle}</p>
              </div>
            </div>

            <div className="px-6 py-5 space-y-8">
              {section.content.map((block, bi) => (
                <div key={bi}>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{block.heading}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{block.text}</p>

                  {'tips' in block && block.tips && (
                    <ul className="space-y-2">
                      {block.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  )}

                  {'schedule' in block && block.schedule && (
                    <div className="space-y-2">
                      {block.schedule.map((item, i) => (
                        <div key={i} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                          <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 shrink-0 min-w-24">
                            <Clock className="w-3.5 h-3.5" />
                            {item.period}
                          </div>
                          <p className="text-sm text-gray-700">{item.task}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {'techniques' in block && block.techniques && (
                    <div className="space-y-3">
                      {block.techniques.map((t, i) => (
                        <div key={i} className="bg-green-50 border border-green-100 rounded-xl p-4">
                          <div className="font-semibold text-green-800 mb-1">{t.name}</div>
                          <p className="text-sm text-green-700">{t.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
