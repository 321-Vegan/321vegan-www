import { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/app/lib/metadata";
import { fetchOpenDataMetadata } from "@/app/lib/datas";
import OpenDataDownloadCard from "@/app/ui/open-data/OpenDataDownloadCard";
import OpenDataNotice, { ODBL_URL } from "@/app/ui/open-data/OpenDataNotice";
import OpenDataTables from "@/app/ui/open-data/OpenDataTables";

export const metadata: Metadata = pageMetadata({
  title: "Données ouvertes",
  description:
    "Téléchargez la base de données des produits de 321 Vegan (codes-barres, statut végane, marques), libre sous licence ODbL.",
  path: "/donnees-ouvertes",
});

// The file is rebuilt once a month: read its description again every hour
export const revalidate = 3600;

const DBCL_URL = "https://opendatacommons.org/licenses/dbcl/1-0/";
const OFF_URL = "https://world.openfoodfacts.org";

const linkClass = "font-medium text-brand-600 border-b border-current/60";
const headingClass = "text-2xl font-semibold text-brand-600 my-8 font-title";

const External = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={linkClass}
  >
    {children}
  </a>
);

export default async function Page() {
  const openData = await fetchOpenDataMetadata();

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 pt-16 space-y-24 lg:px-[12%]">
      <div className="container relative flex flex-col justify-between h-full max-w-6xl px-10 py-24 mx-auto xl:px-0 mt-5">
        <header>
          <h1 className="mb-1 text-5xl text-brand-600 font-extrabold leading-tight">
            Données ouvertes
          </h1>
        </header>

        <main className="flex flex-col gap-16">
          <section>
            <h2 className="mb-12 text-lg font-sans">
              La base de données des produits de 321 Vegan, libre et
              téléchargeable
            </h2>
            <div className="flex flex-col gap-4 leading-relaxed mb-10">
              <p>
                C&apos;est la base qu&apos;utilise l&apos;appli pour le
                scan&nbsp;: les codes-barres des produits, leur statut végane
                et leurs marques. Elle a été construite à partir d&apos;
                <External href={OFF_URL}>Open Food Facts</External>, puis
                corrigée et complétée par l&apos;équipe de 321 Vegan et la
                communauté.
              </p>
              <p>
                Comme celle d&apos;Open Food Facts, elle est diffusée sous la{" "}
                <External href={ODBL_URL}>
                  licence libre Open Database License (ODbL) 1.0
                </External>
                , et son contenu sous{" "}
                <External href={DBCL_URL}>
                  Database Contents License (DbCL) 1.0
                </External>
                . Vous pouvez la télécharger, la réutiliser et la
                redistribuer, y compris à des fins commerciales,{" "}
                <strong>à condition de respecter les règles ci-dessous</strong>
                .
              </p>
            </div>
            <OpenDataDownloadCard metadata={openData} />
          </section>

          <section aria-labelledby="mention" className="scroll-mt-20">
            <h2 id="mention" className={headingClass}>
              Mention obligatoire
            </h2>
            <p className="leading-relaxed mb-6">
              Toute utilisation publique d&apos;informations de la base (site,
              application, API, publication, vidéo, document...) doit afficher
              cette mention&nbsp;:
            </p>
            <OpenDataNotice />

            <h3 className="font-semibold text-lg text-brand-900 mt-10 mb-4">
              Où et comment l&apos;afficher
            </h3>
            <p className="leading-relaxed mb-4">
              La licence demande une mention faite pour que toute personne qui
              voit les informations sache qu&apos;elles viennent de 321 Vegan
              et qu&apos;elles sont disponibles sous licence ODbL (article
              4.3). C&apos;est le cas seulement si la mention&nbsp;:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2 leading-relaxed">
              <li>
                <strong>est affichée à côté des informations</strong>, à chaque
                endroit où elles apparaissent (fiche ou résultat d&apos;un
                produit, liste, carte), et visible en même temps qu&apos;elles,
                sans clic ni autre action. Une page «&nbsp;À propos&nbsp;», des
                crédits ou des conditions d&apos;utilisation ne suffisent
                pas&nbsp;;
              </li>
              <li>
                <strong>est lisible</strong>&nbsp;: d&apos;une taille et
                d&apos;un contraste proches du texte voisin, ni masquée, ni
                réduite, ni retirée après un délai&nbsp;;
              </li>
              <li>
                <strong>garde ses liens</strong> sur un site ou dans une
                application. Ailleurs, les adresses sont écrites en
                entier&nbsp;;
              </li>
              <li>
                dans une image ou une vidéo, <strong>figure dans l&apos;image
                elle-même</strong>, à l&apos;écran tant que les informations
                sont montrées.
              </li>
            </ul>
          </section>

          <section aria-labelledby="conditions-heading">
            <h2 id="conditions-heading" className={headingClass}>
              Ce que la licence impose aussi
            </h2>
            <ul className="list-disc pl-6 flex flex-col gap-3 leading-relaxed">
              <li>
                <strong>Redistribuer la base</strong>, en entier ou en partie,
                telle quelle, modifiée, convertie ou par une API&nbsp;:
                uniquement sous licence ODbL, avec un lien vers la licence, en
                gardant la table <code>license</code> du fichier ou, si le
                format ne le permet pas, ses mentions (article 4.2).
              </li>
              <li>
                <strong>Modifier la base</strong> (la corriger, la compléter, y
                ajouter des produits)&nbsp;: si vous utilisez publiquement le
                résultat, même seulement pour afficher des informations dans
                une application, vous devez le diffuser sous licence ODbL et en
                proposer à ses utilisateur·ices une copie complète, ou la liste
                de vos modifications, dans un format lisible par une machine
                (articles 4.4 et 4.6).
              </li>
              <li>
                <strong>N&apos;ajouter aucune condition</strong>&nbsp;: pas de
                conditions d&apos;utilisation ni de mesure technique qui
                limitent les droits donnés par la licence, sauf à proposer
                aussi une copie libre de la base (article 4.7).
              </li>
              <li>
                <strong>Le nom et le logo de 321 Vegan</strong> ne sont pas
                couverts par la licence&nbsp;: la mention sert à citer la
                source, pas à présenter votre service comme celui de 321 Vegan,
                ni comme approuvé ou soutenu par 321 Vegan.
              </li>
            </ul>
            <p className="leading-relaxed mt-6">
              Ces règles valent dès que vous réutilisez une partie substantielle
              de la base, ce qui comprend l&apos;extraction répétée et
              systématique de petites parties, par exemple en interrogeant nos
              services produit par produit. Sans leur respect, la licence prend
              fin automatiquement (article 9) et la réutilisation n&apos;est
              plus autorisée.
            </p>
          </section>

          <section aria-labelledby="contenu-heading">
            <h2 id="contenu-heading" className={headingClass}>
              Contenu du fichier
            </h2>
            <p className="leading-relaxed mb-8">
              Une base SQLite compressée en gzip, à décompresser avant de
              l&apos;ouvrir (avec <code>gunzip</code>, ou un outil comme DB
              Browser for SQLite). Elle contient trois tables.
            </p>
            <OpenDataTables />
            <p className="leading-relaxed mt-8">
              Les signalements d&apos;erreur, les photos de produits, les
              réponses des marques, les avis, les lieux, les sélections et les
              autres contenus de l&apos;application ne font pas partie de la
              base et ne sont pas diffusés sous cette licence (voir les{" "}
              <Link href="/cgu" className={linkClass}>
                CGU de l&apos;application
              </Link>
              , article 9).
            </p>
          </section>

          <section aria-labelledby="limites-heading">
            <h2 id="limites-heading" className={headingClass}>
              Limites
            </h2>
            <p className="leading-relaxed">
              La base est fournie telle quelle, sans garantie. Les recettes
              changent et des erreurs restent possibles&nbsp;: en cas de doute,
              l&apos;étiquette du produit fait foi. Elle est recréée au début
              de chaque mois, et les statuts peuvent changer entre deux
              mises à jour&nbsp;: l&apos;appli, elle, est à jour en continu.
              Une erreur à signaler, ou une réutilisation à nous faire
              connaître&nbsp;? Écrivez-nous via la{" "}
              <Link href="/contact" className={linkClass}>
                page Contact
              </Link>
              .
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
