# QWEEN source extraction

Source: `/Users/anandpatil/Downloads/drive-download-20261207T063220Z-1-001/`

38 files catalogued: 31 PDFs (1,011 pages), four Illustrator files, two original SVG pattern files, and one brand-board JPEG.

Text was extracted from every PDF where embedded text exists. Image-only pages and outlined text have not been OCRed. `asset-inventory.json` records page counts, source locations and extracted-text paths. The original 1.6 GB source folder remains unchanged.

## Connected to the wrapper

- Original wordmark, wordmark with JEWELS descriptor, and Q monogram paths extracted from the supplied OPEN Design brandbook, pages 23–25. SVG path data and transforms are preserved; no letterforms were redrawn. These are PDF-derived vectors, not a substitute for verifying against original production masters.
- Two supplied scallop SVGs copied byte-for-byte. The first standalone scallop motif is reused by the generator with its original path; the monogram is also available as a motif.
- Five digital colours and their exact documented CMYK/Pantone references, transcribed from pages 62–65.
- Font roles and names from pages 69–77. Embedded commercial PDF fonts were not extracted or redistributed.
- Original clear-space and misuse reference pages. Minimum sizes transcribed from page 28.
- Brand-board image and product/campaign imagery extracted as references, with release rights unconfirmed.
- Four compact PDF reference extracts, 31 document cover previews and 31 text downloads in the local asset library.

## Palette provenance

The main brandbook defines Sunset Rust `#E54D3A`, Teal `#005E5D`, Neutral Beige `#EFDBB2`, White `#FFFFFF` and Black `#000000`. Champagne Gold is a physical foil treatment with no digital HEX specified.

The colour exploration deck proposes Sunset Rust `#E04F39`. The teal exploration document recommends `#036260`. The neighbouring website uses another red (`#C40B0A`). These have not been merged into the canonical palette. The supplied main brandbook was the initial reference. After the user supplied the primary-palette deck and corrected the teal-led introduction, the working primary was updated to Sunset Rust #E04F39 / Pantone 7417 C (palette deck pp. 15, 17, 21). Teal remains a secondary accent from the earlier brandbook. Introductory sections must not use it as the dominant colour. The current palette PDF is available in the asset library. Its yellow directions are alternatives, not additional confirmed colours. No CMYK value has been inferred for the updated primary HEX.

## Status and rights

Source provenance and release approval are separate. All supplied files remain labelled as source references until release approval is confirmed; the default agency-facing library view shows approved assets only. Model and product imagery taken from brand-direction decks should not be assumed to be released campaign photography.

The supplied BRAND FONTS folder is now connected: seven Richmond Display faces, twelve Avenir Next faces, and Exmouth. Native WOFF2 files are used for browser rendering; artwork exports use glyph outlines. Source-font download controls remain disabled. Composition presets, wrapper layout values and additional geometric motifs remain exploratory.

## Collections source

A Collections section has been added to the sidebar and linked to the separately supplied Drive folder: https://drive.google.com/drive/u/0/folders/18jP2oFwul4aXrSq19RF1J7h-Xh8NoBnJ . Its contents have not been imported: the folder redirects to Google sign-in and the connected Drive file tools are not exposed in this chat. `config/collections.ts` holds the source URL and the collection schema; named collections will be populated from source documents once a local download is supplied. No collection names or product facts have been invented.


## Complete Brand Bible extraction

The supplied `Brand Bible 30th Jan.pdf` has been fully extracted as a 197-page reference with 18 chapters. Native text is retained, layout-preserving text is included in the structured JSON, 114 visual/sparse-text pages have supplemental OCR, and all 197 pages have rendered visual references. OCR is separated from native text and may contain recognition errors.

The file is byte-identical to the previously supplied Render Guideline PDF (SHA-256 `8867f4c02ff8cc6863499ca950651e128c868ed351defeba9ca3fba0d8e515ec`). Its printed page labels jump after physical page 9; physical page 10 has printed label 014, and physical page 197 has printed label 201. Both numbering schemes are recorded in the reader and exports.

Resources → Brand Bible provides full-document search, chapter filters, physical page navigation, visual/text modes, zoom and Markdown/plain-text/JSON/ZIP downloads. The original Drive source is preserved exactly: https://drive.google.com/file/d/1v0KaEyQobyvewWVIDbf-C30UQ335bhYA/view?usp=drive_link . Importing this source does not override the user-corrected working primary colour #E04F39.
