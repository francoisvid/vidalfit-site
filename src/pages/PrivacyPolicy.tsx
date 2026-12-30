import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Bell, Trash2 } from 'lucide-react';

export function PrivacyPolicy() {
  const sections = [
    {
      icon: Shield,
      title: "Protection des données",
      content: "Nous utilisons des protocoles de sécurité avancés pour protéger vos informations personnelles."
    },
    {
      icon: Database,
      title: "Collecte des données",
      content: "Nous collectons uniquement les données nécessaires au bon fonctionnement de l'application. (voir section détaillée plus bas)"
    },
    {
      icon: Eye,
      title: "Utilisation des données",
      content: "Vos données servent à faire fonctionner l'application et à l'améliorer. Elles ne sont ni vendues ni partagées à des fins commerciales ; seuls des prestataires techniques y accèdent pour assurer le service (voir « Prestataires »)."
    },
    {
      icon: Bell,
      title: "Communications",
      content: "Vous pouvez gérer vos préférences de communication à tout moment."
    },
    {
      icon: Lock,
      title: "Sécurité",
      content: "Vos données sont stockées de manière sécurisée et cryptée."
    },
    {
      icon: Trash2,
      title: "Suppression",
      content: "Vous pouvez demander la suppression de vos données à tout moment dans l'onglet profil (Dernier onglet)"
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Politique de Confidentialité</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 rounded-lg p-6 border border-white/10"
              >
                <section.icon className="h-8 w-8 text-brand-primary mb-4" />
                <h2 className="text-xl font-semibold text-white mb-2">{section.title}</h2>
                <p className="text-gray-300">{section.content}</p>
              </motion.div>
            ))}
          </div>

          <div className="prose prose-invert max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Informations détaillées</h2>
              <p className="text-gray-300 mb-4">
                Dernière mise à jour : 30 décembre 2026.
              </p>
              <p className="text-gray-300 mb-4">
                Cette politique de confidentialité décrit comment VidalFit collecte, utilise et protège vos informations personnelles lorsque vous utilisez notre application.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Responsable des données</h2>
              <p className="text-gray-300 mb-4">
                François Vidal est responsable du traitement de vos données. Pour toute question ou pour exercer vos droits, écrivez à contact@vidalfit.fr.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Données collectées</h2>
              <ul className="list-disc pl-6 text-gray-300 space-y-2">
                <li>Informations de profil (nom, prénom, email)</li>
                <li>Données d'entraînement</li>
                <li>Objectifs de fitness</li>
                <li>Mesures corporelles (taille, poids, age, genre)</li>
                <li>Historique d'activité</li>
                <li>Messages échangés avec votre coach</li>
                <li>Données de santé que vous choisissez de partager avec l'application (voir « Données de santé »)</li>
                <li>Douleurs ou antécédents que vous indiquez pour adapter votre programme (voir « Douleurs et antécédents »)</li>
                <li>Discussions avec le coach IA, gênes et blessures que vous y notez, si vous l'activez</li>
                <li>Identifiant de notification de votre appareil (jeton), pour vous envoyer les notifications</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Données de santé</h2>
              <p className="text-gray-300 mb-4">
                Sur iPhone, vous pouvez autoriser VidalFit à lire des données d'Apple Santé. Vous choisissez lesquelles, et vous pouvez changer d'avis à tout moment dans les réglages de votre iPhone. Selon vos choix, l'application lit :
              </p>
              <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-4">
                <li>votre sommeil et ses phases ;</li>
                <li>votre variabilité cardiaque, votre pouls au repos et votre fréquence cardiaque ;</li>
                <li>vos entraînements, y compris ceux d'autres applications, et l'effort associé ;</li>
                <li>vos pas, distances, étages et calories dépensées ;</li>
                <li>votre poids, votre taille, votre masse grasse, votre saturation en oxygène et votre fréquence respiratoire.</li>
              </ul>
              <p className="text-gray-300 mb-4">
                Ces données servent à vous montrer votre activité, vos nuits, votre récupération et votre forme. Les calculs de forme et de récupération se font sur votre téléphone : vos relevés de variabilité cardiaque, de pouls et de phases de sommeil ne sont pas envoyés sur nos serveurs. Si vous l'autorisez, l'application enregistre aussi vos séances, leur effort, votre poids et votre taille dans Apple Santé.
              </p>
              <p className="text-gray-300 mb-4">
                Si vous êtes suivi par un coach, vous pouvez lui transmettre vos bilans et vos relevés du jour (durée de sommeil, pas, alimentation, douleurs, blessures). Ils ne sont enregistrés sur nos serveurs et visibles par votre coach qu'avec votre accord, que vous pouvez retirer à tout moment.
              </p>
              <p className="text-gray-300 mb-4">
                Vos données de santé ne sont jamais utilisées à des fins publicitaires, ni vendues.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Douleurs et antécédents</h2>
              <p className="text-gray-300 mb-4">
                À l'inscription, puis dans votre profil (« Mon programme »), vous pouvez indiquer des zones sensibles : cou, épaules, coudes, poignets, dos, hanches, genoux, chevilles, ou un problème cardiaque. Cette question est facultative. Vous pouvez répondre « Aucune », et vous aurez quand même un programme.
              </p>
              <p className="text-gray-300 mb-4">
                Ce sont des données de santé. Nous ne les enregistrons qu'avec votre accord explicite, demandé sur le même écran. Nous conservons les zones choisies et la date de votre accord, sans autre détail médical.
              </p>
              <p className="text-gray-300 mb-4">
                Elles servent uniquement à créer votre programme : nous écartons des exercices qui sollicitent ces zones et nous adaptons l'effort. Ce choix est fait automatiquement par nos serveurs, selon des règles fixes, sans intelligence artificielle. Vous pouvez à tout moment modifier votre programme ou en créer un autre.
              </p>
              <p className="text-gray-300 mb-4">
                Votre coach ne voit pas ces réponses. Elles ne sont transmises ni au coach IA, ni à un autre service que l'hébergeur de nos serveurs, et ne servent jamais à la publicité.
              </p>
              <p className="text-gray-300 mb-4">
                Vous pouvez les modifier ou les effacer dans votre profil, « Mon programme » : les effacer retire votre accord. Le programme déjà créé reste en place jusqu'à ce que vous en créiez un nouveau. Sans action de votre part, nous les gardons tant que votre compte existe, et elles sont supprimées avec lui.
              </p>
              <p className="text-gray-300 mb-4">
                Ce programme ne remplace pas l'avis d'un professionnel de santé. En cas de douleur, d'antécédent ou de doute, parlez-en à votre médecin avant de commencer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Coach IA</h2>
              <p className="text-gray-300 mb-4">
                Le coach IA est facultatif. Il répond grâce à Claude, une intelligence artificielle de la société Anthropic (États-Unis). Rien ne lui est envoyé tant que vous n'avez pas donné votre accord dans l'application. Ensuite, chaque fois que vous lui écrivez, nous transmettons à Anthropic ce qui est utile à la réponse :
              </p>
              <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-4">
                <li>vos messages dans la discussion en cours ;</li>
                <li>votre profil : prénom (ou nom d'utilisateur), âge, sexe, taille, poids, objectif de poids, niveau et objectif ;</li>
                <li>vos programmes, vos séances et votre historique d'entraînement ;</li>
                <li>un résumé de votre forme : condition, fatigue, forme, durée de votre dernière nuit, et si votre sommeil, votre pouls au repos et votre variabilité cardiaque sont sous, dans ou au-dessus de votre habitude ;</li>
                <li>les gênes et blessures que vous avez notées.</li>
              </ul>
              <p className="text-gray-300 mb-4">
                Votre nom de famille, votre adresse e-mail et vos relevés détaillés d'Apple Santé ne sont pas transmis, sauf si vous les écrivez vous-même dans un message. Le résumé de votre forme sert à la réponse en cours et n'est pas enregistré sur nos serveurs.
              </p>
              <p className="text-gray-300 mb-4">
                Vos discussions et votre liste de gênes sont conservées sur nos serveurs jusqu'à ce que vous les supprimiez. Votre coach n'y a pas accès. Si vous retirez votre accord dans l'onglet Coach, elles sont effacées de nos serveurs et plus rien n'est envoyé à Anthropic.
              </p>
              <p className="text-gray-300 mb-4">
                De son côté, Anthropic supprime en principe ces échanges sous 30 jours. Ils peuvent être conservés plus longtemps si la loi l'exige ou s'ils sont signalés comme contraires à ses règles d'utilisation (jusqu'à deux ans). Par défaut, ils ne servent pas à entraîner ses modèles.
              </p>
              <p className="text-gray-300 mb-4">
                Le coach IA peut se tromper. Il ne pose pas de diagnostic et ne remplace pas l'avis d'un professionnel de santé. Il propose, et rien n'est modifié dans vos séances sans votre validation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Import de programmes</h2>
              <p className="text-gray-300 mb-4">
                Lorsqu'un coach importe un programme à partir d'un document, le contenu de ce document est transmis à Anthropic pour être lu et converti en séances, dans les mêmes conditions de conservation. Évitez d'y laisser des informations personnelles inutiles.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Messagerie avec votre coach et notifications</h2>
              <p className="text-gray-300 mb-4">
                Si vous êtes suivi par un coach, vous pouvez échanger des messages avec lui dans l'application. Ces messages sont conservés
                sur nos serveurs et ne sont lisibles que par vous et par votre coach.
              </p>
              <p className="text-gray-300 mb-4">
                Pour vous prévenir d'un nouveau message, nous envoyons une notification sur votre téléphone. Le nom de votre coach et le début
                du message figurent dans cette notification : pour la délivrer, ils transitent par le service de notifications Expo
                (Expo / 650 Industries, Inc.), puis par Apple ou Google selon votre téléphone. Vous pouvez désactiver les notifications
                à tout moment dans les réglages de votre téléphone ; les messages restent alors consultables dans l'application.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Prestataires</h2>
              <p className="text-gray-300 mb-4">
                Nous faisons appel aux prestataires suivants, chacun pour ce qui le concerne :
              </p>
              <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-4">
                <li>Hostinger : hébergement de nos serveurs ;</li>
                <li>Mailjet : envoi des e-mails et liste de contacts ;</li>
                <li>Anthropic : réponses du coach IA et lecture des programmes importés ;</li>
                <li>Expo, Apple et Google : envoi des notifications ;</li>
                <li>RevenueCat, Apple et Google : gestion des abonnements de l'application ;</li>
                <li>Stripe : paiements en ligne des coachs et de leurs clients ;</li>
                <li>PostHog : mesure d'utilisation de l'application et détection des erreurs.</li>
              </ul>
              <p className="text-gray-300 mb-4">
                Certains, dont Anthropic et PostHog, traitent ces données aux États-Unis.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-brand-primary mb-4">Vos droits</h2>
              <p className="text-gray-300 mb-4">
                Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données personnelles.
                Lorsque nous nous appuyons sur votre accord, par exemple pour le coach IA, vos douleurs et antécédents ou le partage de données de santé avec votre coach,
                vous pouvez le retirer à tout moment.
              </p>
              <p className="text-gray-300 mb-4">
                La suppression de votre compte efface aussi vos discussions avec le coach IA et votre liste de gênes, ainsi que vos douleurs et antécédents. Pour exercer vos droits, écrivez à contact@vidalfit.fr. Vous pouvez également
                adresser une réclamation à la CNIL (cnil.fr).
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
