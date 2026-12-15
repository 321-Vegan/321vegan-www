// Tables of the file built by 321vegan-api (build_products_sqlite,
// routes/export.py): to update when a column changes there
const tables = [
  {
    name: "products",
    description: "Les produits, un par code-barres.",
    columns: [
      ["code", "Code-barres (EAN-13, EAN-8 ou UPC)."],
      ["name", "Nom du produit."],
      [
        "brand_id",
        "Marque du produit (id de la table brands), quand elle est connue.",
      ],
      [
        "brand",
        "Marque telle qu'elle a été indiquée, quand le produit n'est rattaché à aucune marque de la table brands.",
      ],
      [
        "status",
        "V : végane. R : non végane. M : peut-être végane (en attente d'une réponse de la marque ou d'une vérification). N : produit envoyé, mais impossible à identifier.",
      ],
      [
        "biodynamie",
        "Y pour un produit issu de l'agriculture biodynamique (label Demeter), signalé comme tel dans l'appli.",
      ],
      [
        "problem",
        "Pour un produit non végane (R), la raison pour laquelle il ne l'est pas.",
      ],
      [
        "has_non_vegan_old_receipe",
        "1 quand une ancienne recette du produit n'était pas végane : des exemplaires peuvent encore être en vente.",
      ],
      [
        "product_type",
        "FOOD : alimentaire. COSMETIC : cosmétique. HOUSEHOLD : produit d'entretien.",
      ],
    ],
  },
  {
    name: "brands",
    description: "Les marques.",
    columns: [
      ["id", "Identifiant de la marque."],
      ["name", "Nom de la marque."],
      [
        "parent_id",
        "Maison mère (id d'une autre marque de la table), quand elle est connue.",
      ],
      ["boycott", "1 pour une marque à éviter selon 321 Vegan."],
    ],
  },
  {
    name: "license",
    description:
      "La licence, la mention à afficher (required_notice), l'adresse de cette page et la date de création du fichier (generated_at). Elle doit rester dans toute copie de la base.",
    columns: [],
  },
];

const OpenDataTables = () => (
  <div className="flex flex-col gap-8">
    {tables.map((table) => (
      <div key={table.name}>
        <h3 className="font-semibold text-lg text-brand-900">
          Table <code className="text-brand-600">{table.name}</code>
        </h3>
        <p className="text-gray-600 mt-1">{table.description}</p>
        {table.columns.length > 0 && (
          <dl className="mt-3 divide-y divide-gray-100 border-y border-gray-100">
            {table.columns.map(([column, description]) => (
              <div
                key={column}
                className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 text-sm"
              >
                <dt>
                  <code className="font-medium text-ink">{column}</code>
                </dt>
                <dd className="mt-1 text-gray-700 sm:col-span-2 sm:mt-0 leading-relaxed">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    ))}
  </div>
);

export default OpenDataTables;
