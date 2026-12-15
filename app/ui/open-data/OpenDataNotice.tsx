import CopyButton from "@/app/ui/components/CopyButton";

// The notice of article 4.3 of the ODbL, with the database's name and address.
// Also written in the file: required_notice in 321vegan-api (LICENSE,
// routes/export.py), to change together.
export const SITE_URL = "https://321vegan.fr";
export const ODBL_URL = "https://opendatacommons.org/licenses/odbl/1-0/";

const noticeText = `Contient des informations de 321 Vegan (${SITE_URL}), disponibles sous licence Open Database License (ODbL) (${ODBL_URL}).`;
const noticeHtml = `Contient des informations de <a href="${SITE_URL}">321 Vegan</a>, disponibles sous licence <a href="${ODBL_URL}">Open Database License (ODbL)</a>.`;

// CopyButton reads its text as HTML: escaped, the HTML itself is copied
const escapeHtml = (html: string) =>
  html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const linkClass = "border-b border-current/60";
const buttonClass =
  "flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-brand-600 border border-brand-600 hover:bg-brand-600 hover:text-white transition-colors cursor-pointer mt-auto";

const OpenDataNotice = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="flex flex-col gap-4 border border-brand-50 rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold text-brand-900">
        Sur un site ou dans une application
      </h3>
      <p className="p-4 text-sm text-brand-600 rounded-md bg-brand-50 leading-relaxed">
        Contient des informations de{" "}
        <a href={SITE_URL} className={linkClass}>
          321 Vegan
        </a>
        , disponibles sous licence{" "}
        <a href={ODBL_URL} className={linkClass}>
          Open Database License (ODbL)
        </a>
        .
      </p>
      <pre className="p-4 text-xs text-gray-700 rounded-md bg-gray-50 whitespace-pre-wrap break-all">
        <code>{noticeHtml}</code>
      </pre>
      <CopyButton text={escapeHtml(noticeHtml)} className={buttonClass}>
        Copier le HTML
      </CopyButton>
    </div>
    <div className="flex flex-col gap-4 border border-brand-50 rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold text-brand-900">
        Sans lien possible (image, vidéo, document imprimé)
      </h3>
      <p className="p-4 text-sm text-brand-600 rounded-md bg-brand-50 leading-relaxed break-words">
        {noticeText}
      </p>
      <CopyButton text={noticeText} className={buttonClass}>
        Copier le texte
      </CopyButton>
    </div>
  </div>
);

export default OpenDataNotice;
