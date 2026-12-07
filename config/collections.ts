export type Collection = {
  id: string;
  name: string;
  tagline: string;
  story: string;
  inspiration: string;
  designLanguage: string;
  materials: string;
  keyPieces: string[];
  image?: string;
  sourceFiles: { name: string; path: string }[];
};
export const collectionSource = {
  name: 'QWEEN collection documents',
  url: 'https://drive.google.com/drive/u/0/folders/18jP2oFwul4aXrSq19RF1J7h-Xh8NoBnJ',
  status: 'awaiting-import' as const,
};
// Populate from the supplied collection documents; do not infer collection stories.
export const collections: Collection[] = [];
