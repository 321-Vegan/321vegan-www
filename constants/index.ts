export const IS_DEVMODE = process.env.NODE_ENV === "development";

export const API_URL = process.env.BACKEND_API_URL;

// Bucket of the restaurant photos and selection covers
export const S3_STORAGE_URL = process.env.S3_STORAGE_URL

// Products database published as open data (ODbL) in the same bucket, rebuilt
// every month by 321vegan-api (make open-data)
export const OPEN_DATA_DATABASE_URL = `${S3_STORAGE_URL}/open-data/321vegan-produits.db.gz`;
export const OPEN_DATA_METADATA_URL = `${S3_STORAGE_URL}/open-data/321vegan-produits.json`;
