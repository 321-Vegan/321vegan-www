import { Database } from "lucide-react";
import DownloadButton from "@/app/ui/components/DownloadButton";
import { OPEN_DATA_DATABASE_URL } from "@/constants/index";
import { OpenDataMetadataType } from "@/types/definitions";

// "1er décembre 2026": the file is rebuilt on the 1st of each month
const formatDate = (date: string) =>
  new Date(date)
    .toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Paris",
    })
    .replace(/^1 /, "1er ");

const formatSize = (bytes: number) =>
  `${(bytes / 1_000_000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} Mo`;

interface OpenDataDownloadCardProps {
  // Null when the description of the file couldn't be read
  metadata: OpenDataMetadataType | null;
}

const OpenDataDownloadCard = ({ metadata }: OpenDataDownloadCardProps) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-6 border border-brand-50 rounded-lg p-6 shadow-md">
    <span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
      <Database className="size-8" aria-hidden="true" />
    </span>
    <div className="flex-1">
      <h3 className="font-semibold text-lg">Base des produits 321 Vegan</h3>
      <p className="text-sm text-gray-600 leading-relaxed mt-1">
        {metadata
          ? `${metadata.products.toLocaleString("fr-FR")} produits et ${metadata.brands.toLocaleString("fr-FR")} marques, mise à jour le ${formatDate(metadata.updated_at)}.`
          : "Mise à jour chaque mois."}
      </p>
      <p className="text-sm text-gray-600 leading-relaxed">
        Fichier SQLite compressé (gzip)
        {metadata ? `, ${formatSize(metadata.size)}` : ""}, sous licence ODbL.
      </p>
    </div>
    <div className="sm:w-56 sm:shrink-0">
      <DownloadButton href={OPEN_DATA_DATABASE_URL}>Télécharger</DownloadButton>
    </div>
  </div>
);

export default OpenDataDownloadCard;
