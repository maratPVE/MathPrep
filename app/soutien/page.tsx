import { Users, Mail, MessageCircle, HelpCircle, CheckCircle, Clock, Heart } from 'lucide-react';

export const metadata = {
  title: 'Soutien bénévole — BacMaths',
  description: 'Demande de l\'aide bénévole pour tes révisions du Bac Maths.',
};

const faqs = [
  {
    q: 'Le soutien est-il vraiment gratuit ?',
    a: 'Oui, totalement gratuit. Les bénévoles s\'engagent sur la base du volontariat pour aider les élèves en difficulté.',
  },
  {
    q: 'Dans quel délai vais-je recevoir une réponse ?',
    a: 'Les bénévoles s\'engagent à répondre sous 48h, souvent beaucoup plus vite. Le service est ponctuel, pas un suivi régulier.',
  },
  {
    q: 'Pour quel type de question peut-on demander de l\'aide ?',
    a: 'Pour tout concept du programme de Terminale Spécialité Maths sur lequel tu bloques : compréhension d\'un théorème, méthode pour résoudre un exercice, formule incomprise…',
  },
  {
    q: 'Comment se déroule l\'aide ?',
    a: 'Par email ou par messagerie. Le bénévole répond à ta question avec des explications adaptées à ton niveau. Pour une aide plus prolongée, d\'autres ressources existent.',
  },
  {
    q: 'Je veux devenir bénévole, comment faire ?',
    a: 'Envoie-nous un email avec ton niveau (BTS, Licence, Master, Ingénieur) et les chapitres que tu peux encadrer. Bienvenue dans l\'équipe !',
  },
];

export default function SoutienPage() {
  const mailtoLink =
    'mailto:hidex0912@gmail.com?subject=Demande%20de%20soutien%20BacMaths&body=Bonjour%2C%0A%0AJ\'ai%20besoin%20d\'aide%20sur%20le%20chapitre%20:%20[CHAPITRE]%0A%0AMa%20question%20:%20[TA%20QUESTION]%0A%0AMerci%20!';
  const volunteerLink =
    'mailto:hidex0912@gmail.com?subject=Je%20veux%20devenir%20b%C3%A9n%C3%A9vole%20BacMaths&body=Bonjour%2C%0A%0AJe%20souhaite%20devenir%20b%C3%A9n%C3%A9vole%20sur%20BacMaths.%0A%0ANiveau%20:%20[TON%20NIVEAU]%0AChapitres%20que%20je%20peux%20encadrer%20:%20[LISTE]%0A%0AMerci%20!';

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-2">
          <Users className="w-4 h-4" />
          Soutien bénévole
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          Tu bloques sur un concept ?
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl">
          Des étudiants bénévoles en ingénierie et en sciences sont disponibles pour t&apos;aider ponctuellement — gratuitement.
        </p>
      </div>

      {/* How it works */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Comment ça fonctionne</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: MessageCircle,
              color: 'bg-blue-50 text-blue-600',
              step: '1',
              title: 'Décris ta question',
              desc: 'Explique le concept sur lequel tu bloques et où tu en es dans ta compréhension.',
            },
            {
              icon: Mail,
              color: 'bg-indigo-50 text-indigo-600',
              step: '2',
              title: 'Envoie ta demande',
              desc: 'Clique sur le bouton ci-dessous pour nous envoyer un email avec ta question.',
            },
            {
              icon: CheckCircle,
              color: 'bg-green-50 text-green-600',
              step: '3',
              title: 'Reçois une réponse',
              desc: 'Un bénévole te répond avec des explications claires sous 48 heures.',
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-3`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-gray-400 mb-1">ÉTAPE {item.step}</div>
              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white">
          <HelpCircle className="w-8 h-8 mb-4 text-indigo-200" />
          <h3 className="font-bold text-xl mb-2">Demander de l&apos;aide</h3>
          <p className="text-indigo-200 text-sm mb-5 leading-relaxed">
            Tu es bloqué sur un exercice ou un concept ? Envoie-nous ta question et un bénévole te répondra.
          </p>
          <div className="flex items-center gap-2 text-xs text-indigo-200 mb-5">
            <Clock className="w-4 h-4" />
            Réponse sous 48h — Gratuit — Sans engagement
          </div>
          <a
            href={mailtoLink}
            className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm"
          >
            <Mail className="w-4 h-4" /> Envoyer ma question
          </a>
        </div>

        <div className="bg-green-600 rounded-2xl p-6 text-white">
          <Heart className="w-8 h-8 mb-4 text-green-200" />
          <h3 className="font-bold text-xl mb-2">Devenir bénévole</h3>
          <p className="text-green-100 text-sm mb-5 leading-relaxed">
            Tu es en BTS, Licence, Master ou école d&apos;ingénieur ? Aide les lycéens à préparer leur Bac en partageant tes connaissances.
          </p>
          <div className="flex items-center gap-2 text-xs text-green-200 mb-5">
            <Clock className="w-4 h-4" />
            Ponctuel — À ton rythme — Valorisable sur CV
          </div>
          <a
            href={volunteerLink}
            className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors text-sm"
          >
            <Users className="w-4 h-4" /> Rejoindre l&apos;équipe
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-gray-100 rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors font-medium text-gray-900 text-sm list-none">
                {faq.q}
                <HelpCircle className="w-4 h-4 text-gray-400 shrink-0 ml-3" />
              </summary>
              <div className="px-4 pb-4 pt-1 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Note */}
      <p className="text-center text-xs text-gray-400 mt-6">
        Ce service est assuré bénévolement dans le cadre du projet Ingénieur Citoyen — CESI 2025.
        Pour un accompagnement scolaire régulier, d&apos;autres dispositifs existent (cours particuliers, associations locales).
      </p>
    </main>
  );
}
