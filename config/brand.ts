import sourceDocuments from './source-documents.json';
const primaryPaletteSource = 'User-supplied primary palette deck';
const sourceBook = 'Supplied OPEN Design brandbook, 18th May';
export const brand = {
  name: 'QWEEN', version: '0.1', updated: '2026-12-07',
  notice: 'Working edition. Source-backed brand references; asset release approval remains to be confirmed.',
  source: sourceBook,
  colours: [
    { name: 'Sunset Rust', hex: '#E04F39', cmyk: null, pantone: '7417 C', group: 'Primary', usage: 'The lead colour for brand introductions and expressive surfaces: warmth, pride and energy.', source: `${primaryPaletteSource}, pp. 15, 17, 21`, approved: false },
    { name: 'Teal', hex: '#005E5D', cmyk: '91, 44, 58, 27', pantone: '7721 C', group: 'Accent', usage: 'A secondary accent from the earlier brandbook. It does not lead brand introductions.', source: `${sourceBook}, p. 65`, approved: false },
    { name: 'Neutral Beige', hex: '#EFDBB2', cmyk: '6, 12, 33, 0', pantone: '7506 C', group: 'Neutral', usage: 'Warm, grounding surfaces and supporting applications.', source: `${sourceBook}, p. 65`, approved: false },
    { name: 'White', hex: '#FFFFFF', cmyk: '0, 0, 0, 0', pantone: '', group: 'Primary', usage: 'A clear stage for the identity and its expressive lead colour.', source: `${sourceBook}, p. 64`, approved: false },
    { name: 'Black', hex: '#000000', cmyk: '0, 0, 0, 100', pantone: '', group: 'Primary', usage: 'Typography, high-contrast identity and monochrome applications.', source: `${sourceBook}, p. 64`, approved: false },
  ],
  typography: { heading: 'Richmond Display', body: 'Avenir Next', script: 'Exmouth', fallbackHeading: 'Georgia', fallbackBody: 'Arial', filesAvailable: true, sourceFontDownloadsEnabled: false, source: `${sourceBook}, pp. 69–77` },
  logos: [
    { id: 'wordmark', name: 'Primary wordmark', path: '/brand-assets/logos/qween-wordmark-master.svg', width: 576.189, height: 144.45, approved: false, source: `${sourceBook}, p. 23` },
    { id: 'jewels', name: 'Wordmark with descriptor', path: '/brand-assets/logos/qween-wordmark-jewels.svg', width: 576.189, height: 192.425, approved: false, source: `${sourceBook}, p. 24` },
    { id: 'monogram', name: 'Q monogram', path: '/brand-assets/logos/qween-monogram.svg', width: 160.94, height: 178.49, approved: false, source: `${sourceBook}, p. 25` },
  ],
  combinations: [
    { name: 'Signature', fg: '#FFFFFF', bg: '#E04F39', approved: false },
    { name: 'Sunset Rust & ink', fg: '#000000', bg: '#E04F39', approved: false },
    { name: 'Warm neutral', fg: '#000000', bg: '#EFDBB2', approved: false },
    { name: 'Teal & beige', fg: '#EFDBB2', bg: '#005E5D', approved: false },
    { name: 'Monochrome', fg: '#000000', bg: '#FFFFFF', approved: false },
  ],
  motifs: ['Scallop', 'Brand symbol', 'Diamond', 'Facet', 'Sparkle', 'Floral', 'Custom'] as const,
  tokens: {
    colour: { primary: '#E04F39', teal: '#005E5D', beige: '#EFDBB2', background: '#FFFFFF', text: '#000000' },
    typography: { display: 'Richmond Display, Georgia, serif', body: 'Avenir Next, Arial, sans-serif', script: 'Exmouth', headingToBodyRatio: 3 },
    spacing: [4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 72, 80],
    radius: { none: '0px', small: '2px', control: '4px' },
    motion: { fast: '150ms', normal: '250ms', easing: 'cubic-bezier(0.2, 0, 0, 1)' },
    breakpoints: { mobile: '640px', tablet: '900px', desktop: '1200px' },
  },
  patternPresets: [
    { name: 'Packaging', fg: '#FFFFFF', bg: '#E04F39', across: 8, scale: 65, rotation: 0, layout: 'staggered', ratio: '1:1' },
    { name: 'Social media', fg: '#E04F39', bg: '#FFFFFF', across: 6, scale: 55, rotation: 45, layout: 'grid', ratio: '4:5' },
    { name: 'Stationery', fg: '#000000', bg: '#EFDBB2', across: 10, scale: 30, rotation: 0, layout: 'diamond', ratio: '3:2' },
    { name: 'Website', fg: '#EFDBB2', bg: '#FFFFFF', across: 12, scale: 40, rotation: 20, layout: 'diagonal', ratio: '16:9' },
    { name: 'Campaign', fg: '#FFFFFF', bg: '#E04F39', across: 5, scale: 65, rotation: 0, layout: 'radial', ratio: '4:5' },
  ],
  figmaUrl: 'https://www.figma.com/design/ryG2cG1rJhxDHzD93lGFDd/Qween-Design-System-2.0',
};
export const navigation = [
  { title: 'Overview', items: [['Introduction', '/'], ['Brand philosophy', '/overview/philosophy'], ['Brand personality', '/overview/personality'], ['Collections', '/collections']] },
  { title: 'Brand identity', items: [['Logo', '/brand/logo'], ['Colour', '/brand/colour'], ['Typography', '/brand/typography'], ['Iconography', '/brand/iconography'], ['Graphic elements', '/brand/graphic-elements'], ['Patterns', '/brand/patterns']] },
  { title: 'Creative direction', items: [['Photography', '/creative-direction/photography'], ['Art direction', '/creative-direction/art-direction'], ['Motion', '/creative-direction/motion'], ['Tone of voice', '/creative-direction/tone-of-voice'], ['Layout & composition', '/creative-direction/layout']] },
  { title: 'Applications', items: [['Social media', '/applications/social-media'], ['Digital advertising', '/applications/digital-advertising'], ['Website', '/applications/website'], ['Packaging', '/applications/packaging'], ['Retail & signage', '/applications/retail'], ['Print collateral', '/applications/print']] },
  { title: 'Design system', items: [['Foundations', '/design-system/foundations'], ['Design tokens', '/design-system/tokens'], ['Components', '/design-system/components'], ['UI patterns', '/design-system/patterns']] },
  { title: 'Tools', items: [['Pattern generator', '/tools/pattern-generator'], ['Logo studio', '/tools/logo-studio'], ['Colour studio', '/tools/colour-studio'], ['Typography playground', '/tools/typography-playground'], ['Gradient generator', '/tools/gradient-generator'], ['Creative canvas', '/tools/creative-canvas']] },
  { title: 'Resources', items: [['Brand Bible', '/resources/brand-bible'], ['Asset library', '/resources/asset-library'], ['Downloads', '/resources/downloads'], ['Figma libraries', '/resources/figma'], ['Canva reference', '/resources/canva'], ['Changelog', '/resources/changelog']] },
];
export const allPages = navigation.flatMap(group => group.items.map(([title, href]) => ({ title, href, group: group.title })));
export type Asset = { id: string; name: string; category: string; format: string; path: string; preview?: string; dimensions: string; approved: boolean; version: string; updated: string; source: string; sourceUrl?: string };
const sourceMeta = { approved: false, version: 'Supplied reference', updated: brand.updated };
export const assets: Asset[] = [
  { id: 'brand-bible-extraction', name: 'qween-brand-bible-extraction.zip', category: 'Brand documents', format: 'ZIP', path: '/brand-assets/brand-bible/qween-brand-bible-extraction.zip', preview: '/brand-assets/brand-bible/pages/page-001.jpg', dimensions: '197 pages · full text + visuals', ...sourceMeta, version: 'Complete extraction · 18 chapters', source: 'Brand Bible 30th Jan.pdf · native text, supplemental OCR and all rendered pages', sourceUrl: 'https://drive.google.com/file/d/1v0KaEyQobyvewWVIDbf-C30UQ335bhYA/view?usp=drive_link' },
  { id: 'primary-palette-deck', name: 'qween-primary-palette-reference.pdf', category: 'Brand documents', format: 'PDF', path: '/brand-assets/documents/qween-primary-palette-reference.pdf', preview: '/brand-assets/previews/primary-palette-015.jpg', dimensions: '33 source pages', ...sourceMeta, version: 'User-supplied primary palette reference', source: 'Brand Primary Color Palatte (1).pdf · Sunset Rust, pp. 15, 17, 21; yellow alternatives, pp. 25–30' },
  ...sourceDocuments,
  ...brand.logos.map(logo => ({ id: logo.id, name: logo.path.split('/').pop()!, category: 'Logos', format: 'SVG', path: logo.path, dimensions: `${Math.round(logo.width)} × ${Math.round(logo.height)}`, ...sourceMeta, version: 'Vector extracted', source: logo.source })),
  ...[1,2].map(n=>({id:`scallop-${n}`,name:`qween-scallop-0${n}.svg`,category:'Patterns',format:'SVG',path:`/brand-assets/patterns/qween-scallop-0${n}.svg`,dimensions:'1920 × 1080',...sourceMeta,version:'Original supplied SVG',source:'Brand Patterns / By OPEN Agency'})),
  { id: 'brand-board', name: 'qween-brand-board.jpg', category: 'Brand documents', format: 'JPG', path: '/brand-assets/images/qween-brand-board.jpg', dimensions: '2299 × 1240', ...sourceMeta, source: 'Supplied brand board' },
  { id: 'product-imagery', name: 'qween-product-imagery-reference.jpg', category: 'Photography', format: 'JPG', path: '/brand-assets/images/jewellery-editorial.jpg', dimensions: '1314 × 1640', ...sourceMeta, source: `${sourceBook}, p. 175 · imagery reference, release rights unconfirmed` },
  { id: 'campaign-imagery', name: 'qween-campaign-reference.jpg', category: 'Campaign assets', format: 'JPG', path: '/brand-assets/images/qween-campaign-reference.jpg', dimensions: '1800 × 914', ...sourceMeta, source: `${sourceBook}, p. 43 · imagery reference, release rights unconfirmed` },
  ...[{id:'identity',pages:'18–32',preview:26},{id:'colour',pages:'62–66',preview:65},{id:'typography',pages:'69–77',preview:70},{id:'voice',pages:'81–90',preview:84}].map(d=>({id:`reference-${d.id}`,name:`qween-${d.id}-reference.pdf`,category:'Brand documents',format:'PDF',path:`/brand-assets/documents/qween-${d.id}-reference.pdf`,preview:`/brand-assets/previews/brandbook-${String(d.preview).padStart(3,'0')}.jpg`,dimensions:'1920 × 1080 pt',...sourceMeta,version:'Extracted reference pages',source:`${sourceBook}, pp. ${d.pages}`})),
];
