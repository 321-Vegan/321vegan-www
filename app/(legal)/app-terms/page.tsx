import { Metadata } from "next";
import { pageMetadata } from "@/app/lib/metadata";
import { owner } from "@/assets/assets";
import { Check, Mail } from "lucide-react";
import Link from "next/link";
import Admonition from "@/app/ui/components/Admonition";
import ObfuscateEmailAddress from "@/app/ui/components/ObfuscateEmailAddress";

export const metadata: Metadata = pageMetadata({
  title: "CGU & Politique de confidentialité de l'application",
  path: "/cgu",
});

export default function Page() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <header>
            <h1 className="text-3xl font-bold text-ink mb-2">
              Conditions générales d&apos;utilisation & Politique de
              confidentialité de l&apos;application
            </h1>
            <p className="text-gray-500 mb-8">
              Applicable à l&apos;application mobile{" "}
              <span className="font-bold">{owner.name}</span> (iOS et
              Android)
            </p>
          </header>

          <main>
            <h2 className="text-2xl font-bold text-brand-700 mb-6 pb-2 border-b border-gray-200">
              Conditions générales d&apos;utilisation
            </h2>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                1. Présentation
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  est une application mobile qui aide ses
                  utilisateur&middot;ice&middot;s à découvrir et identifier des
                  produits véganes, et à trouver sur une carte des lieux
                  proposant des options véganes (restaurants, cafés,
                  épiceries, food trucks, hébergements…). L&apos;utilisation
                  de l&apos;application vaut acceptation des présentes
                  conditions. En créant un compte, nécessaire pour
                  contribuer, vous acceptez les présentes conditions,
                  notamment l&apos;article 7 sur les contributions.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                2. Utilisation de l&apos;application
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  L&apos;application est accessible gratuitement. La création
                  d&apos;un compte est facultative. Certains avantages sont
                  réservés aux abonné&middot;e&middot;s&nbsp;: Nutri-Score et
                  Green-Score sans limite, thèmes personnalisés, badge de
                  soutien et code ami personnalisé.
                </p>
                <Admonition variant="indigo">
                  <p className="text-sm">
                    Nous améliorons constamment la fiabilité de la base de
                    données et contactons les marques pour vérifier les
                    produits, mais les résultats des scans sont fournis à
                    titre d&apos;information uniquement. Les données peuvent
                    contenir des erreurs car traitées par des humains, et les
                    marques changent parfois leurs formules sans prévenir.
                  </p>
                </Admonition>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                3. Abonnements auto-renouvelables
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  propose des abonnements optionnels en 3 paliers (Graine,
                  Fleur, Arbre), disponibles en formule mensuelle ou annuelle.
                  Tous les paliers donnent accès aux mêmes avantages.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Paiement&nbsp;:</span>{" "}
                        le montant est prélevé sur votre compte Apple (via
                        iTunes) ou Google Play à la confirmation de
                        l&apos;achat&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Renouvellement automatique&nbsp;:
                        </span>{" "}
                        l&apos;abonnement se renouvelle automatiquement à la
                        fin de chaque période&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Gestion et annulation&nbsp;:
                        </span>{" "}
                        vous pouvez gérer ou annuler votre abonnement à tout
                        moment depuis les réglages de votre compte Apple ou
                        Google Play&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Pas de remboursement&nbsp;:
                        </span>{" "}
                        aucune période en cours ne sera remboursée en cas
                        d&apos;annulation. L&apos;accès aux avantages reste
                        actif jusqu&apos;à la fin de la période déjà
                        payée&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Modification des prix&nbsp;:
                        </span>{" "}
                        en cas de modification tarifaire, vous en serez
                        informé&middot;e au préalable. Le nouveau tarif
                        s&apos;appliquera au prochain renouvellement.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                4. Droit de rétractation
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Conformément à l&apos;article L.221-28 13° du Code de la
                  consommation, le droit de rétractation ne s&apos;applique
                  pas aux contrats de fourniture d&apos;un contenu numérique
                  non fourni sur un support matériel dont l&apos;exécution a
                  commencé après accord préalable exprès du consommateur et
                  renoncement exprès à son droit de rétractation.
                </p>
                <Admonition variant="yellow">
                  <p className="text-sm">
                    En confirmant l&apos;achat d&apos;un abonnement sur
                    l&apos;App Store ou le Google Play Store, vous reconnaissez
                    que l&apos;accès aux avantages de l&apos;abonnement débute
                    immédiatement et vous renoncez expressément à votre droit
                    de rétractation de 14 jours. Vous conservez toutefois la
                    possibilité de demander l&apos;annulation ou un
                    remboursement directement auprès d&apos;Apple ou de
                    Google, selon leurs propres politiques.
                  </p>
                </Admonition>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                5. Âge minimum et capacité à contracter
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  L&apos;utilisation de l&apos;application et la souscription
                  à un abonnement supposent que vous disposiez de la capacité
                  juridique de contracter au sens du droit français. Les
                  personnes mineures doivent obtenir l&apos;autorisation
                  préalable de leur représentant légal avant de créer un
                  compte ou de souscrire un abonnement payant&nbsp;; ce dernier
                  demeure responsable des achats effectués depuis le compte de
                  la personne mineure dont il a la charge.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                6. Compte utilisateur
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Vous êtes responsable de la confidentialité de vos
                  identifiants de connexion. Tout usage de votre compte est
                  réputé effectué par vous.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                7. Contributions des utilisateur&middot;ice&middot;s
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Avec un compte, vous pouvez enrichir l&apos;application&nbsp;:
                  envoyer des produits (code-barres, nom, marque, photos),
                  noter et commenter des produits et des lieux, indiquer le
                  prix payé, envoyer des photos, ajouter des lieux, proposer
                  des modifications et créer des sélections de lieux à
                  partager ou à rendre publiques.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Une participation libre&nbsp;:
                        </span>{" "}
                        toute contribution est facultative et bénévole. Elle
                        ne crée aucune obligation (ni quantité, ni délai, ni
                        régularité). Vous pouvez arrêter à tout moment, sans prévenir&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Produits envoyés&nbsp;:
                        </span>{" "}
                        les informations de produits que vous envoyez
                        (code-barres, nom, marque, statut…) peuvent être
                        intégrées à la base de données des produits, diffusée
                        sous licence libre ODbL (voir l&apos;article 9). Vous
                        accordez à {owner.name}, gratuitement, pour le monde
                        entier et pour toute la durée des droits, le droit non
                        exclusif de les reproduire, de les représenter, de les
                        adapter (correction, traduction) et de les intégrer à
                        cette base, de les exploiter dans l&apos;application,
                        sur ses autres supports et dans le cadre de ses
                        activités, y compris commerciales, et de les diffuser
                        sous cette licence, qui permet à chacun&middot;e de
                        les réutiliser. Les photos de produits n&apos;en font
                        pas partie&nbsp;: elles relèvent de la licence sur vos
                        photos ci-dessous. Ce droit peut être transmis à toute
                        personne qui reprendrait l&apos;exploitation de
                        l&apos;application et subsiste après la suppression de
                        votre compte&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Sources&nbsp;:</span>{" "}
                        n&apos;envoyez que ce que vous constatez vous-même,
                        sur l&apos;emballage du produit ou dans une réponse de
                        la marque. Vous garantissez que vos contributions ne
                        sont pas copiées d&apos;une autre base de données,
                        d&apos;une autre application ou d&apos;un autre site,
                        sauf autorisation de son titulaire ou licence
                        compatible avec l&apos;ODbL, comme celle
                        d&apos;Open Food Facts&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Publication&nbsp;:</span>{" "}
                        la décision de publier un produit, et le statut
                        affiché, appartiennent à {owner.name} seul, qui peut
                        corriger, compléter ou refuser une contribution&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Aide à la vérification&nbsp;:
                        </span>{" "}
                        un accès aux outils de vérification ou de modération
                        peut être proposé à certaines personnes, selon des
                        critères définis par {owner.name}. Il ne change rien à
                        ce qui précède&nbsp;: il reste facultatif et
                        bénévole, n&apos;est assorti d&apos;aucune
                        obligation, et peut être abandonné à tout moment ou
                        retiré par {owner.name}, notamment si les
                        vérifications ne sont pas exploitables&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Licence sur vos avis, photos et lieux&nbsp;:
                        </span>{" "}
                        vous restez propriétaire de vos textes et de vos
                        photos, et vous accordez à {owner.name}, gratuitement
                        et pour le monde entier, le droit non exclusif de les
                        reproduire, de les adapter (recadrage, redimensionnement)
                        et de les afficher dans l&apos;application et sur ses
                        supports de communication, aussi longtemps
                        qu&apos;ils y restent publiés, y compris après la
                        suppression de votre compte&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Vos photos&nbsp;:</span>{" "}
                        vous garantissez en être l&apos;auteur&middot;ice ou
                        disposer de l&apos;autorisation de leur
                        auteur&middot;ice. Il est interdit d&apos;envoyer des
                        photos trouvées sur Internet (Google Maps, réseaux
                        sociaux, site de l&apos;établissement ou de la marque,
                        autres guides ou applications…) sans
                        l&apos;autorisation expresse de leur
                        titulaire. Vous vous engagez également à ne pas y
                        montrer de personne reconnaissable sans son
                        accord&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Vos avis&nbsp;:</span>{" "}
                        ils doivent refléter une expérience réelle et
                        personnelle. Sont interdits les avis sur un
                        établissement que vous gérez, où vous travaillez ou
                        dont vous êtes concurrent&middot;e, ainsi que les
                        avis rémunérés ou obtenus en échange d&apos;un
                        avantage&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Contenus interdits&nbsp;:
                        </span>{" "}
                        propos injurieux, diffamatoires, discriminatoires ou
                        haineux, informations personnelles sur des tiers,
                        publicité, contenus sans rapport avec le lieu ou le
                        produit concerné ou portant atteinte aux droits
                        d&apos;autrui&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Modération&nbsp;:</span>{" "}
                        les commentaires, photos, lieux ajoutés et propositions
                        de modification sont vérifiés par notre équipe avant
                        publication. Une note sans commentaire ni photo est
                        publiée directement. Nous pouvons refuser ou retirer
                        à tout moment une contribution qui ne
                        respecte pas les présentes conditions. Cette
                        vérification porte sur le respect des présentes
                        règles&nbsp;: elle ne permet pas de savoir qui
                        détient les droits sur une photo, ce qui reste sous
                        votre responsabilité&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Responsabilité&nbsp;:
                        </span>{" "}
                        vous êtes seul&middot;e responsable des contenus que
                        vous publiez. Si un tiers met en cause {owner.name} à
                        cause de l&apos;une de vos contributions, par exemple
                        une photo dont vous ne détenez pas les droits, vous
                        vous engagez à garantir {owner.name} de toute
                        réclamation, dans la mesure où elle résulte du
                        non-respect de vos engagements&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Sélections publiques&nbsp;:
                        </span>{" "}
                        une sélection rendue publique est visible de tou&middot;te&middot;s
                        les utilisateur&middot;ice&middot;s et ne peut plus
                        redevenir privée. Vous pouvez toutefois la supprimer
                        à tout moment&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Retrait et suppression du compte&nbsp;:
                        </span>{" "}
                        vous pouvez modifier ou supprimer vos avis et vos
                        photos à tout moment. Si vous supprimez votre compte,
                        vos avis, photos, lieux ajoutés et propositions de
                        modification déjà publiés restent visibles, mais ne
                        sont plus associés à votre pseudo. Les informations
                        de produits intégrées à la base de données y
                        restent, comme dans les copies déjà diffusées sous
                        licence ODbL.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                8. Signaler un contenu
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  En tant qu&apos;hébergeur des contributions,{" "}
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  n&apos;est pas responsable des contenus publiés par les
                  utilisateur&middot;ice&middot;s tant que nous n&apos;avons
                  pas connaissance de leur caractère illicite. Si une photo,
                  un avis ou un autre contenu porte atteinte à vos droits
                  (droit d&apos;auteur, droit à l&apos;image…) ou vous semble
                  illicite, signalez-le-nous par e-mail en indiquant&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>vos nom et adresse e-mail&nbsp;;</span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>le lieu et le contenu concernés&nbsp;;</span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        les raisons pour lesquelles il devrait être retiré
                        et, s&apos;il s&apos;agit de vos droits, ce qui en
                        atteste&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        une déclaration attestant que votre signalement est
                        fait de bonne foi.
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-lg my-2 p-6 flex flex-col sm:flex-row items-center sm:justify-between">
                  <p className="text-gray-600">Adresse de signalement&nbsp;:</p>
                  <span className="inline-flex items-center text-blue-600 hover:text-blue-500">
                    <Mail className="size-5 mr-1" strokeWidth={1} />
                    <ObfuscateEmailAddress className="whitespace-nowrap" />
                  </span>
                </div>
                <p>
                  Nous examinons chaque signalement dans les meilleurs délais.
                  Si un contenu est retiré, son auteur&middot;ice est
                  informé&middot;e du motif et peut contester la décision par
                  e-mail. Un signalement abusif engage la responsabilité de
                  son auteur&middot;ice.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                9. Contenu et propriété intellectuelle
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  À l&apos;exception des contributions des
                  utilisateur&middot;ice&middot;s (voir l&apos;article 7) et
                  de la base de données des produits (ci-dessous),
                  l&apos;ensemble du contenu de l&apos;application (textes,
                  images, logos, design) est la propriété de{" "}
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  et est protégé par les lois relatives à la propriété
                  intellectuelle. Toute reproduction non autorisée est
                  interdite. Le code source de l&apos;application est publié
                  sous licence libre GNU AGPL v3.
                </p>
                <p>
                  La base de données des produits (code-barres, nom, marque,
                  statut végane, raison pour laquelle un produit n&apos;est
                  pas végane, biodynamie, ancienne recette, type de produit,
                  ainsi que la liste des marques,
                  leur maison mère et l&apos;indication boycott) est mise à
                  disposition sous licence{" "}
                  <a
                    href="https://opendatacommons.org/licenses/odbl/1-0/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-current/60"
                  >
                    Open Database License (ODbL) 1.0
                  </a>
                  , et son contenu sous licence{" "}
                  <a
                    href="https://opendatacommons.org/licenses/dbcl/1-0/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-current/60"
                  >
                    Database Contents License (DbCL) 1.0
                  </a>
                  . Elle contient des informations issues d&apos;
                  <a
                    href="https://world.openfoodfacts.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-current/60"
                  >
                    Open Food Facts
                  </a>
                  , disponibles sous licence ODbL. Elle est téléchargeable
                  sur la page{" "}
                  <Link
                    href="/donnees-ouvertes"
                    className="border-b border-current/60"
                  >
                    Données ouvertes
                  </Link>
                  . Vous pouvez la réutiliser aux conditions de cette licence détaillées
                  sur cette page, notamment&nbsp;: afficher la mention qui
                  cite {owner.name}, à côté des informations réutilisées, et
                  diffuser sous la même licence toute base de données qui en
                  dérive.
                </p>
                <p>
                  Les signalements d&apos;erreur, les photos de produits, les
                  réponses des marques, les avis, les lieux, les sélections et
                  les autres contenus de l&apos;application ne font pas partie
                  de cette base et ne sont pas diffusés sous cette licence.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                10. Limitation de responsabilité
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  fournit des informations à titre indicatif. Nous nous
                  efforçons de maintenir des données exactes, mais nous ne
                  pouvons garantir l&apos;exhaustivité ni l&apos;exactitude de
                  toutes les informations. En cas de doute sur la composition
                  d&apos;un produit, référez-vous à l&apos;étiquette du
                  produit.
                </p>
                <p>
                  Les informations sur les lieux (options véganes, horaires,
                  prix, services, statut d&apos;ouverture) sont en grande
                  partie renseignées par la communauté et peuvent ne plus
                  être à jour&nbsp;: un établissement peut changer sa carte,
                  ses horaires ou fermer sans que nous en soyons
                  informé&middot;e&middot;s. Les avis reflètent
                  l&apos;opinion de leurs auteur&middot;ice&middot;s et non
                  celle de {owner.name}. Les liens vers les menus et sites
                  des établissements mènent à des sites tiers dont nous ne
                  sommes pas responsables. En cas de doute, renseignez-vous
                  directement auprès de l&apos;établissement.
                </p>
                <Admonition variant="yellow">
                  <p className="text-sm">
                    L&apos;indication «&nbsp;options sans gluten&nbsp;» est
                    déclarative et ne garantit pas l&apos;absence de gluten
                    ni de contamination croisée. Si vous êtes
                    cœliaque ou allergique, vérifiez systématiquement auprès
                    de l&apos;établissement avant de commander.
                  </p>
                </Admonition>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                11. Résiliation et suspension du compte
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  se réserve le droit de suspendre ou de supprimer, à tout
                  moment et sans préavis, l&apos;accès au compte d&apos;un·e
                  utilisateur&middot;ice en cas de non-respect des présentes
                  conditions ou d&apos;usage frauduleux ou abusif de
                  l&apos;application (signalements mensongers répétés, faux
                  avis, publication répétée de contenus interdits, tentative
                  d&apos;accès non autorisé, atteinte à la sécurité ou au bon
                  fonctionnement du service). Dans ce cas, aucune
                  somme déjà versée ne sera remboursée par{" "}
                  {owner.name}, sans préjudice des droits dont vous pourriez
                  disposer au titre des politiques de remboursement propres à
                  Apple ou Google Play.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                12. Dispositions spécifiques à l&apos;App Store (Apple)
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Lorsque l&apos;application est téléchargée depuis
                  l&apos;App Store, les stipulations suivantes s&apos;ajoutent
                  aux présentes conditions&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        Les présentes conditions constituent un accord conclu
                        exclusivement entre vous et {owner.name}, à
                        l&apos;exclusion d&apos;Apple Inc. (&laquo;
                        Apple &raquo;)&nbsp;; {owner.name}, et non Apple, est
                        seule responsable de l&apos;application et de son
                        contenu&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        Apple n&apos;a aucune obligation de fournir des
                        services de maintenance ou de support concernant
                        l&apos;application&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        En cas de non-conformité de l&apos;application à une
                        garantie applicable, vous pouvez en informer Apple,
                        qui vous remboursera le cas échéant le prix
                        d&apos;achat de l&apos;application&nbsp;; dans la
                        mesure permise par la loi, Apple n&apos;aura aucune
                        autre obligation de garantie concernant
                        l&apos;application&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        Apple n&apos;est pas responsable du traitement de vos
                        réclamations ou de celles d&apos;un tiers relatives à
                        l&apos;application ou à votre possession et/ou
                        utilisation de celle-ci, y compris les réclamations
                        relatives à la responsabilité du fait des produits, à
                        la conformité légale ou réglementaire, ou à la
                        protection des consommateurs ou de la vie privée&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        En cas de réclamation d&apos;un tiers selon laquelle
                        l&apos;application porterait atteinte à ses droits de
                        propriété intellectuelle, {owner.name} sera seule
                        responsable de l&apos;instruction, de la défense et du
                        règlement de cette réclamation&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        Vous devez respecter les conditions des accords de
                        tiers applicables lors de l&apos;utilisation de
                        l&apos;application (par exemple, votre contrat
                        d&apos;abonnement mobile)&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        Apple et ses filiales sont des tiers bénéficiaires des
                        présentes conditions et, dès votre acceptation, Apple
                        aura le droit de les faire valoir à votre encontre en
                        tant que tiers bénéficiaire.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                13. Droit applicable et juridiction compétente
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Les présentes conditions sont soumises au droit français. En
                  dehors des cas où la loi ne le permet pas, il est fait
                  attribution exclusive de juridiction aux tribunaux
                  compétents de Paris.
                </p>
                <p>
                  Conformément aux articles L.616-1 et suivants du Code de la
                  consommation, en cas de litige, vous pouvez recourir
                  gratuitement à un médiateur de la consommation en vue de la
                  résolution amiable du litige, avant toute action en justice.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="text-xl font-semibold text-ink mb-4">
                14. Modification des conditions
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Nous pouvons modifier ces conditions. Chaque version est
                  datée en bas de cette page. En cas de modification
                  importante, nous vous en informerons dans
                  l&apos;application avant son entrée en vigueur&nbsp;; si
                  vous avez un compte, nous pourrons vous demander
                  d&apos;accepter la nouvelle version pour continuer à
                  contribuer. Si vous ne l&apos;acceptez pas, vous pouvez
                  cesser d&apos;utiliser l&apos;application et supprimer
                  votre compte. Pour les autres modifications,
                  l&apos;utilisation continue de l&apos;application vaut
                  acceptation des nouvelles conditions.
                </p>
              </div>
            </section>

            <h2
              id="confidentialite"
              className="text-2xl font-bold text-brand-700 mb-6 pb-2 border-b border-gray-200 scroll-mt-20"
            >
              Politique de confidentialité
            </h2>
            {/* Its own date: the one at the bottom is the version of the
                terms accepted in the app (CURRENT_TERMS_VERSION) */}
            <p className="text-gray-500 italic -mt-3 mb-6">
              Mise à jour le 18 décembre 2026&nbsp;: statistiques
              d&apos;usage anonymes (point 6).
            </p>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                1. Collecte d&apos;informations
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  L&apos;utilisation d&apos;un compte est facultative. Vous
                  pouvez utiliser l&apos;application sans créer de compte.
                </p>
                <p>Lorsque vous créez un compte, nous collectons&nbsp;:</p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Adresse e-mail&nbsp;:
                        </span>{" "}
                        pour l&apos;identification et la connexion&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Pseudo&nbsp;:</span>{" "}
                        nom d&apos;affichage, visible des autres
                        utilisateur&middot;ice&middot;s à côté de vos avis
                        et de vos sélections partagées ou publiques (avec le
                        badge de soutien si vous êtes abonné&middot;e)&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Nombre de produits envoyés&nbsp;:
                        </span>{" "}
                        statistique liée à votre activité&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Nombre de produits scannés&nbsp;:
                        </span>{" "}
                        statistique liée à votre activité&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Date depuis laquelle vous êtes vegan&nbsp;:
                        </span>{" "}
                        information déclarative facultative&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Suivi B12 (facultatif)&nbsp;:
                        </span>{" "}
                        dates de prise et fréquence de supplémentation,
                        uniquement si vous utilisez le rappel B12 avec un
                        compte, pour afficher votre historique et vos
                        statistiques personnelles&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Signalements d&apos;erreur&nbsp;:
                        </span>{" "}
                        commentaire et contact facultatif, ainsi que la
                        réponse de notre équipe&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Code ami&nbsp;:
                        </span>{" "}
                        identifiant généré automatiquement (personnalisable
                        par les abonné&middot;e&middot;s), que vous pouvez
                        communiquer pour qu&apos;on vous envoie des
                        sélections&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Avis sur les lieux&nbsp;:
                        </span>{" "}
                        note globale, notes détaillées facultatives, prix
                        payé par personne, commentaire et photos
                        facultatifs&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Lieux ajoutés et propositions de modification&nbsp;:
                        </span>{" "}
                        informations sur le lieu, commentaire et photos
                        facultatifs, ainsi que la décision de notre
                        équipe&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Lieux enregistrés&nbsp;:
                        </span>{" "}
                        liste personnelle, visible de vous seul&middot;e&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Sélections&nbsp;:</span>{" "}
                        titre, description, lieux choisis et vos notes sur
                        chacun, image de couverture facultative, ainsi que
                        les sélections qu&apos;on vous envoie et votre
                        réponse&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Acceptation des conditions&nbsp;:
                        </span>{" "}
                        la version des présentes conditions que vous avez
                        acceptée et sa date, pour en garder la preuve&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Nouvelles par e-mail (facultatif)&nbsp;:
                        </span>{" "}
                        votre accord pour en recevoir, ou son retrait, avec
                        la date de chaque choix.
                      </span>
                    </li>
                  </ul>
                </div>
                <p>
                  Les métadonnées des photos que vous envoyez (position GPS,
                  appareil, date de prise de vue) sont supprimées dès leur
                  réception par nos serveurs, avant tout stockage.
                </p>
                <p>
                  Avec votre autorisation d&apos;accès à la localisation, que
                  vous ayez un compte ou non&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Sur la carte&nbsp;:</span>{" "}
                        votre position sert à afficher les lieux autour de
                        vous et à les trier par distance. Elle est envoyée à
                        nos serveurs le temps de la recherche, mais
                        n&apos;est pas conservée&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Lors d&apos;un scan&nbsp;:</span>{" "}
                        la position est enregistrée avec le produit scanné
                        (et associée à votre compte si vous êtes
                        connecté&middot;e) afin d&apos;identifier le magasin
                        où il est vendu. Pour trouver les magasins à
                        proximité, seules les coordonnées, sans aucun
                        identifiant, sont transmises à Geoapify (service
                        cartographique basé sur OpenStreetMap). Sans
                        autorisation, le scan n&apos;est pas enregistré sur
                        nos serveurs.
                      </span>
                    </li>
                  </ul>
                </div>
                <p>
                  En cas d&apos;abonnement, nous traitons également&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Identifiant de transaction&nbsp;:
                        </span>{" "}
                        fourni par Apple ou Google&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Type d&apos;abonnement et date d&apos;expiration
                          &nbsp;:
                        </span>{" "}
                        pour gérer votre accès.
                      </span>
                    </li>
                  </ul>
                </div>
                <Admonition variant="teal">
                  <p className="text-sm">
                    Nous n&apos;avons jamais accès à vos informations
                    bancaires. Les paiements sont intégralement gérés par
                    Apple (App Store) ou Google (Google Play). Aucune autre
                    donnée personnelle ou sensible (nom, adresse, numéro de
                    téléphone) n&apos;est collectée.
                  </p>
                </Admonition>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                2. Utilisation des informations
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>Les informations collectées sont utilisées uniquement pour&nbsp;:</p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        permettre la création et la gestion de votre compte
                        utilisateur&middot;ice, et vous envoyer les e-mails
                        qui le concernent (mot de passe, changement
                        d&apos;adresse, évolution des présentes
                        conditions)&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        vous envoyer des nouvelles de {owner.name} par e-mail
                        (nouveautés de l&apos;application, parcours, appels
                        au soutien), seulement si vous l&apos;avez
                        accepté. Vous pouvez arrêter à tout moment dans les
                        paramètres de l&apos;application ou avec le lien de
                        désinscription présent dans chaque e-mail&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>gérer votre abonnement et vos accès&nbsp;;</span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>afficher vos statistiques personnelles&nbsp;;</span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        permettre à notre équipe de modération de vérifier
                        vos contributions&nbsp;: pour cela, elle voit votre
                        pseudo, la date de création de votre compte et le
                        nombre de vos contributions&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        améliorer l&apos;expérience utilisateur&middot;ice,
                        notamment grâce aux statistiques d&apos;usage
                        anonymes décrites au point 6.
                      </span>
                    </li>
                  </ul>
                </div>
                <p>
                  Nous ne vendons, ne louons et ne partageons aucune donnée
                  personnelle identifiable avec des tiers.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                3. Partenariats et données anonymisées
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  pourrait collaborer avec des marques partenaires afin de
                  mettre en avant certains produits et analyser leur
                  visibilité. Ces partenariats reposent exclusivement sur des
                  données anonymisées et des statistiques globales, sans
                  possibilité d&apos;identifier un&middot;e utilisateur&middot;ice
                  individuel&middot;le.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                4. Vos droits
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Conformément au RGPD, vous disposez des droits suivants sur
                  vos données personnelles&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">Accès&nbsp;:</span>{" "}
                        obtenir une copie de vos données&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Rectification&nbsp;:
                        </span>{" "}
                        corriger des informations inexactes&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Suppression&nbsp;:
                        </span>{" "}
                        supprimer votre compte et toutes vos données&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        <span className="font-semibold">
                          Portabilité&nbsp;:
                        </span>{" "}
                        recevoir vos données dans un format structuré.
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-lg my-2 p-6 flex flex-col sm:flex-row items-center sm:justify-between">
                  <p className="text-gray-600">
                    Vous pouvez exercer ces droits directement dans
                    l&apos;application ou en nous contactant à&nbsp;:
                  </p>
                  <span className="inline-flex items-center text-blue-600 hover:text-blue-500">
                    <Mail className="size-5 mr-1" strokeWidth={1} />
                    <ObfuscateEmailAddress className="whitespace-nowrap" />
                  </span>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                5. Conservation des données
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Les données sont conservées tant que votre compte reste
                  actif. En cas de suppression de compte, vos données
                  personnelles sont supprimées (adresse e-mail, profil,
                  lieux enregistrés, sélections, suivi B12…). Vos
                  contributions (avis, photos, lieux ajoutés, propositions
                  de modification, produits envoyés, signalements) ainsi
                  que l&apos;historique de vos scans sont conservés de
                  façon anonyme&nbsp;: ils ne sont plus associés à votre
                  compte ni à votre pseudo.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                6. Statistiques d&apos;usage, cookies et traceurs
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  L&apos;application{" "}
                  <span className="font-bold text-nowrap">{owner.name}</span>{" "}
                  n&apos;utilise ni cookies, ni publicité, ni outil de suivi
                  d&apos;un tiers (Google, Facebook…).
                </p>
                <p>
                  Pour l&apos;améliorer, nous mesurons son utilisation de
                  façon anonyme, que vous ayez un compte ou non, avec Matomo,
                  un logiciel libre installé sur notre propre serveur, en
                  France. Sont mesurés&nbsp;:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 my-2">
                  <ul className="space-y-4 text-gray-600 leading-relaxed">
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        les écrans consultés et le temps passé sur
                        chacun&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        quelques actions&nbsp;: un scan et son résultat
                        (sans le produit), une prise de B12 notée, un jour du
                        parcours terminé, la consultation de l&apos;offre
                        d&apos;abonnement et l&apos;appui sur
                        «&nbsp;S&apos;abonner&nbsp;», l&apos;ouverture de la
                        fiche d&apos;un restaurant ou d&apos;un magasin,
                        d&apos;une catégorie du Vegandex ou du site d&apos;un
                        partenaire&nbsp;;
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="size-6 text-blue-500 shrink-0"
                        strokeWidth={1}
                      />
                      <span>
                        le type d&apos;appareil (téléphone ou tablette), la
                        version principale de son système, sa langue et une
                        ville approximative.
                      </span>
                    </li>
                  </ul>
                </div>
                <p>
                  Ces statistiques ne sont jamais liées à votre compte
                  (ni e-mail, ni pseudo), ni partagées, ni utilisées à
                  d&apos;autres fins. Votre adresse IP est tronquée avant
                  tout enregistrement. L&apos;appareil est reconnu par un
                  identifiant aléatoire, renouvelé tous les 13 mois. Les
                  données détaillées sont supprimées après 6 mois&nbsp;:
                  seules des statistiques globales sont conservées.
                </p>
                <p>
                  Conformément aux recommandations de la CNIL sur la mesure
                  d&apos;audience, elles ne demandent pas votre
                  consentement, mais vous pouvez les refuser à tout moment
                  dans l&apos;application&nbsp;:{" "}
                  <span className="font-semibold">
                    Paramètres &gt; Informations légales &gt; Statistiques
                    d&apos;usage
                  </span>
                  . Plus rien n&apos;est alors envoyé et l&apos;identifiant
                  de l&apos;appareil est effacé.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                7. Sécurité
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Nous mettons en œuvre des mesures de sécurité raisonnables
                  pour protéger vos informations. Cependant, aucune méthode de
                  transmission ou de stockage électronique n&apos;est
                  totalement sécurisée.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h3 className="text-xl font-semibold text-ink mb-4">
                8. Modifications
              </h3>
              <div className="prose text-gray-600 mb-5 leading-relaxed">
                <p>
                  Nous pouvons mettre à jour cette politique à tout moment.
                  Toute modification sera publiée sur cette page avec la date
                  de mise à jour.
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-ink mb-4">
                9. Contact
              </h3>
              <div className="bg-gray-50 rounded-lg p-6 flex flex-col sm:flex-row items-center sm:justify-between leading-relaxed">
                <p className="text-gray-600">
                  Des questions sur les présentes CGU ou sur la politique de
                  confidentialité de l&apos;application&nbsp;?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center text-blue-600 hover:text-blue-500 border-b border-current/60"
                >
                  <Mail className="size-5 mr-1" strokeWidth={1} />
                  Contactez {owner.name}
                </Link>
              </div>
            </section>
          </main>

          <footer className="prose text-gray-600 mt-8 mb-5 leading-relaxed">
            <p className="flex items-center gap-2">
              <span className="italic">
                Dernière mise à jour&nbsp;:
              </span>
              {/* The version every account accepts in the app: change
                  CURRENT_TERMS_VERSION in 321vegan-api (models/user_consent.py)
                  with it when the changes must be accepted again */}
              <span>15 décembre 2026</span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
