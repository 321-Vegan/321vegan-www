import { FileText } from "lucide-react";
import DownloadButton from "@/app/ui/components/DownloadButton";

// Downloaded from the app (Parcours 321 Vegan, "Les réponses aux idées
// reçues"): replace the file when the course's answers change
const href = "/docs/31-reponses-aux-remarques.pdf";

const RemarksDownloadCard = () => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-6 border border-brand-50 rounded-lg p-6 shadow-md hover:-translate-y-1 transition-all duration-500">
    <span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
      <FileText className="size-8" aria-hidden="true" />
    </span>
    <div className="flex-1">
      <h3 className="font-semibold text-lg">31 réponses aux remarques</h3>
      <p className="text-sm text-gray-600 leading-relaxed mt-1">
        «&nbsp;Les véganes sont carencé·es&nbsp;», «&nbsp;Et les Inuits,
        alors&nbsp;?&nbsp;», «&nbsp;C&apos;est trop difficile&nbsp;»... Les
        remarques que l&apos;on entend le plus souvent, et de quoi y répondre,
        sources à l&apos;appui. Ces réponses sont tirées du Parcours 321 Vegan,
        à suivre dans l&apos;appli.
      </p>
    </div>
    <div className="sm:w-56 sm:shrink-0">
      <DownloadButton href={href}>Télécharger (PDF)</DownloadButton>
    </div>
  </div>
);

export default RemarksDownloadCard;
