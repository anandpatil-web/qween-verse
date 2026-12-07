# QWEEN — Brand Guidelines

A responsive, editorial brand-book wrapper built with Next.js App Router, TypeScript, Tailwind CSS, Lucide and Motion. The current delivery prioritises the wrapper while final brand assets are supplied.

## Run

```sh
npm install
npm run dev -- --port 3012
```

Open http://localhost:3012. For a production preview, run `npm run build` then `npm start` (port 3012, or set `PORT`). The static site is exported to `out/`; no database or authentication is required.

Webpack is selected explicitly because Turbopack's build-worker networking is restricted in the desktop execution sandbox.

## What is included

- 37 content routes with persistent, collapsible sidebar navigation, breadcrumbs, active-section highlighting and keyboard-accessible global search (⌘/Ctrl K).
- Collections section linked to the supplied collection folder, with overview, story, design-language and material tabs; source-specific collection details await import.
- Editorial introduction; reusable guideline page layouts; logo, colour and typography page templates; creative direction and application templates.
- Six interactive studio previews using native SVG, including a pattern generator and logo studio. Settings stay in local storage. SVG and Canvas-based PNG exports contain artwork only.
- Searchable asset-library wrapper with category/format filters, approval-aware views, individual downloads and selection-based ZIP downloads.
- Design-system foundations, copyable tokens, interactive component examples, Figma reference and changelog.
- Responsive mobile navigation, keyboard focus management, native dialogs and reduced-motion support.

## Connect final brand assets

1. Place files in `public/brand-assets/` under `logos/`, `patterns/`, `fonts/` and `images/`.
2. Update `config/brand.ts`: colour tokens, typefaces, original logo paths/viewBoxes, motifs, palette combinations, asset metadata and tool presets.
3. Set an asset's `approved` flag only after brand-team confirmation. The default library view shows approved assets only.
4. Replace editorial prompts in `content/guidelines/index.ts` and supplied-image slots in the homepage and guideline templates.
5. Register licensed fonts with `@font-face` in `app/globals.css`. Do not enable downloadable font files without redistribution rights.

## Supplied assets and provenance

The local folder `drive-download-20261207T063220Z-1-001` has been catalogued: 38 files, including 31 PDFs totalling 1,011 pages. PDF text, where present, is saved in `content/extracted/`; the source index is `content/asset-inventory.json`. Image-only pages have not been OCRed. The original 1.6 GB folder remains unchanged.

The wrapper now uses source-derived wordmarks and monogram, exact brandbook palette values, original scallop SVG patterns, clear-space and minimum-size rules, source imagery and typography references. The asset library includes compact reference PDFs, source vectors, a brand board, imagery references and 31 extracted-text downloads. Original heavyweight PDFs and Illustrator files stay in the source folder.

Read `content/extraction-report.md` for detailed provenance and conflicting palette references. Source files are not automatically release-approved. The default library shows only approved assets; the supplied-source tab exposes review material. Your supplied BRAND FONTS folder is integrated: seven Richmond Display faces, twelve Avenir Next faces extracted from the supplied TTC, and Exmouth. The browser uses WOFF2 versions; original face data is retained for artwork outlines. Font filenames are resolved against their internal style metadata. Source-font download buttons remain disabled; artwork exports contain glyph outlines rather than embedded fonts. See `content/font-inventory.json`.

The brand introduction and section headers lead with Sunset Rust #E04F39 / Pantone 7417 C from the user-supplied Brand Primary Color Palatte (1).pdf (pp. 15, 17, 21). The earlier OPEN Design brandbook records Sunset Rust #E54D3A; that historical difference remains documented. Teal #005E5D is a secondary accent, not the introduction colour. Neutral Beige, Black and White retain their earlier brandbook references. The primary-palette deck also explores yellow alternatives; these have not been added as confirmed colours. Champagne Gold remains a physical foil reference. No CMYK value is invented for the new primary HEX.

No Drive connection is required for the current local asset set. The project source is hosted at https://github.com/anandpatil-web/qween-verse; the website has not been deployed.

## Verify

```sh
npm run build
npm run typecheck
npm test
```

Tests check WCAG contrast against known values, render every pattern layout, compare repeated seamless tiles against full artwork at the pixel level, verify transparency, check each exported navigation route and validate the local asset files. Run the build before the route-export test.

The seamless-tile export produces the untransformed repeating base grid. Full-canvas exports include canvas layout transforms and drag offsets. Individual motif rotation is retained in seamless tiles. Radial compositions are full-canvas exports only. PNG exports support 1×, 2× and 4×; transparent backgrounds are optional. SVG and PNG exports outline brand-font text using the browser’s exact glyph positions and the supplied font data; exported artwork needs no installed fonts.

Asset status is presentation metadata, not access control. Use non-confidential assets in this static prototype.

## Shared Canva design

The supplied Canva edit URL is linked under Resources → Canva reference and in the asset library. The original design remains in Canva; its contents have not been copied or inferred. The URL is configured in `config/resources.ts`.

## Complete Brand Bible

Resources → Brand Bible provides all 197 physical PDF pages, native text, supplemental OCR from 114 visual/sparse-text pages, chapter navigation, full-document search and visual/text reading modes. The original Drive URL is retained exactly. Markdown, plain text, structured JSON and a ZIP containing all 197 rendered pages are available locally. The 543 MB original PDF is unchanged and remains outside the static site. Source print labels differ from physical page numbers; both are recorded. OCR is separate from native text and may contain recognition errors. The previously corrected primary colour remains #E04F39; importing this document does not revert it.
