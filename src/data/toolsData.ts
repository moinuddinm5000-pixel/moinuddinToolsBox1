import { CategoryInfo, ToolItem } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'pdf-image',
    name: 'PDF & Image Utilities',
    description: 'Extract, compress, convert, crop, and manipulate image and PDF files client-side.',
    iconName: 'Image',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
  },
  {
    id: 'text-content',
    name: 'Text & Content Utilities',
    description: 'Analyze, convert cases, diff, format, and generate placeholder text.',
    iconName: 'FileText',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
  },
  {
    id: 'developer-code',
    name: 'Developer & Code Utilities',
    description: 'Format JSON, encode Base64, decode JWT, test Regex, and compute hashes.',
    iconName: 'Code',
    badgeColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
  },
  {
    id: 'math-design',
    name: 'Design, Converters & Generators',
    description: 'Create QR codes, barcodes, CSS gradients, passwords, and convert units.',
    iconName: 'Palette',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
  },
  {
    id: 'calc-time',
    name: 'Calculators & Time Tools',
    description: 'Calculate loans, percentages, dates, aspect ratios, and manage timers.',
    iconName: 'Calculator',
    badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
  }
];

export const TOOLS: ToolItem[] = [
  // PDF & Image Utilities (1-6)
  {
    id: 'pdf-image-extractor',
    title: 'Images from PDF Extractor',
    shortDesc: 'Extract high-resolution embedded images from any uploaded PDF document instantly.',
    fullDesc: 'Upload a PDF file to render pages and extract embedded raster images safely in your browser. Download individual extracted images or save them with high resolution.',
    category: 'pdf-image',
    iconName: 'FileImage',
    tags: ['pdf', 'extract', 'image', 'picture', 'pdf.js'],
    isPopular: true
  },
  {
    id: 'image-compressor',
    title: 'Image Compressor & Resizer',
    shortDesc: 'Compress and resize JPEG, PNG, and WebP images while reducing file size.',
    fullDesc: 'Optimize image dimensions and quality percentage with real-time file size comparison before and after compression.',
    category: 'pdf-image',
    iconName: 'Minimize2',
    tags: ['image', 'compress', 'resize', 'optimize', 'jpg', 'png', 'webp'],
    isPopular: true
  },
  {
    id: 'image-format-converter',
    title: 'Image Format Converter',
    shortDesc: 'Convert images between PNG, JPG, WebP, GIF, and SVG preview formats.',
    fullDesc: 'Seamlessly convert images to modern formats like WebP or standard PNG/JPG right in the browser canvas.',
    category: 'pdf-image',
    iconName: 'RefreshCw',
    tags: ['convert', 'format', 'png', 'jpg', 'webp', 'gif']
  },
  {
    id: 'image-crop-rotate',
    title: 'Image Crop, Rotate & Flip',
    shortDesc: 'Interactive image cropping, 90° rotation, and horizontal/vertical flip.',
    fullDesc: 'Fine-tune image orientation, apply aspect ratio presets, or crop custom regions with canvas export.',
    category: 'pdf-image',
    iconName: 'Crop',
    tags: ['crop', 'rotate', 'flip', 'canvas', 'edit']
  },
  {
    id: 'color-palette-extractor',
    title: 'Color Palette Extractor',
    shortDesc: 'Upload an image to extract dominant color palettes with HEX and RGB codes.',
    fullDesc: 'Extract beautiful color palettes from photos, branding graphics, or UI screenshots with copyable color values.',
    category: 'pdf-image',
    iconName: 'Pipette',
    tags: ['color', 'palette', 'picker', 'hex', 'rgb', 'design'],
    isPopular: true
  },
  {
    id: 'favicon-generator',
    title: 'Favicon & App Icon Generator',
    shortDesc: 'Generate multi-resolution favicons (16x16, 32x32, 180x180, 512x512) and HTML headers.',
    fullDesc: 'Create browser favicons and mobile app icons with custom background colors and HTML link tags.',
    category: 'pdf-image',
    iconName: 'AppWindow',
    tags: ['favicon', 'icon', 'app', 'pwa', 'html']
  },

  // Text & Content Utilities (7-12)
  {
    id: 'word-counter',
    title: 'Word & Character Counter',
    shortDesc: 'Count words, characters, sentences, paragraphs, and estimate reading time.',
    fullDesc: 'Analyze document text with reading time estimation, character density, reading level, and word frequency.',
    category: 'text-content',
    iconName: 'Hash',
    tags: ['count', 'words', 'characters', 'reading time', 'seo', 'essay'],
    isPopular: true
  },
  {
    id: 'text-case-converter',
    title: 'Text Case Converter',
    shortDesc: 'Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, etc.',
    fullDesc: 'Transform text casing formats instantly including Title Case, camelCase, kebab-case, CONSTANT_CASE, and Alternating.',
    category: 'text-content',
    iconName: 'Type',
    tags: ['case', 'uppercase', 'lowercase', 'camelcase', 'titlecase', 'snakecase']
  },
  {
    id: 'lorem-generator',
    title: 'Lorem Ipsum Generator',
    shortDesc: 'Generate custom paragraphs, sentences, words, or HTML lists of placeholder text.',
    fullDesc: 'Generate dummy text for layout designs with options for standard classic, modern english, or tech-themed lorem.',
    category: 'text-content',
    iconName: 'FileText',
    tags: ['lorem', 'ipsum', 'placeholder', 'text', 'generator', 'dummy']
  },
  {
    id: 'diff-checker',
    title: 'Text Diff Checker',
    shortDesc: 'Compare two text snippets side-by-side to highlight added, modified, or removed lines.',
    fullDesc: 'Identify difference between two versions of text or code with line-by-line breakdown and inline highlighting.',
    category: 'text-content',
    iconName: 'GitCompare',
    tags: ['diff', 'compare', 'text', 'code', 'git', 'delta'],
    isPopular: true
  },
  {
    id: 'markdown-editor',
    title: 'Live Markdown Editor',
    shortDesc: 'Write Markdown with real-time side-by-side HTML preview and formatting tools.',
    fullDesc: 'Feature-rich Markdown editor supporting bold, italic, code blocks, tables, lists, and HTML/MD export.',
    category: 'text-content',
    iconName: 'Edit3',
    tags: ['markdown', 'editor', 'preview', 'html', 'docs', 'readme']
  },
  {
    id: 'text-deduplicator-sorter',
    title: 'Line Sorter & Deduplicator',
    shortDesc: 'Sort text lines alphabetically, remove duplicate lines, and trim whitespace.',
    fullDesc: 'Clean lists by removing duplicate entries, sorting alphabetically or by length, trimming spaces, and adding line numbers.',
    category: 'text-content',
    iconName: 'ListOrdered',
    tags: ['sort', 'dedupe', 'duplicate', 'unique', 'lines', 'cleaner']
  },

  // Developer & Code Utilities (13-20)
  {
    id: 'json-formatter',
    title: 'JSON Formatter & Validator',
    shortDesc: 'Pretty print, format, validate, minify, and inspect JSON with error diagnostics.',
    fullDesc: 'Format raw JSON with configurable tab spacing, syntax error highlighting, minification, and tree viewer.',
    category: 'developer-code',
    iconName: 'Braces',
    tags: ['json', 'format', 'pretty print', 'validate', 'minify', 'api'],
    isPopular: true
  },
  {
    id: 'base64-converter',
    title: 'Base64 Encoder & Decoder',
    shortDesc: 'Encode or decode plain text and binary files to/from Base64 format.',
    fullDesc: 'Convert plain text, data URIs, or uploaded files to Base64 strings and decode Base64 back to raw content.',
    category: 'developer-code',
    iconName: 'Binary',
    tags: ['base64', 'encode', 'decode', 'binary', 'string']
  },
  {
    id: 'url-encoder-decoder',
    title: 'URL Encoder & Decoder',
    shortDesc: 'Encode string parameters for safe web URLs or decode encoded URL components.',
    fullDesc: 'Safe URL string percent-encoding/decoding with query parameters key-value table inspector.',
    category: 'developer-code',
    iconName: 'Link',
    tags: ['url', 'uri', 'encode', 'decode', 'query', 'params']
  },
  {
    id: 'code-formatter-minifier',
    title: 'HTML/CSS/JS Formatter',
    shortDesc: 'Format and minify web code snippets (HTML, CSS, JavaScript) for clean layout.',
    fullDesc: 'Format messy code or compress source code by removing excess whitespace and comments.',
    category: 'developer-code',
    iconName: 'Code2',
    tags: ['html', 'css', 'javascript', 'minify', 'beautify', 'format']
  },
  {
    id: 'hash-generator',
    title: 'Crypto Hash Generator',
    shortDesc: 'Generate SHA-1, SHA-256, SHA-512, and MD5 hashes using Web Crypto API.',
    fullDesc: 'Compute cryptographic checksums and hashes for passwords, files, or strings securely in browser.',
    category: 'developer-code',
    iconName: 'ShieldCheck',
    tags: ['hash', 'sha256', 'sha512', 'md5', 'crypto', 'checksum'],
    isPopular: true
  },
  {
    id: 'regex-tester',
    title: 'Regex Tester & Visualizer',
    shortDesc: 'Test JavaScript regular expressions against test strings with live match details.',
    fullDesc: 'Validate regex patterns with flag controls (g, i, m, s), capture group breakdown, and match highlights.',
    category: 'developer-code',
    iconName: 'Regex',
    tags: ['regex', 'pattern', 'test', 'match', 'expression', 'developer']
  },
  {
    id: 'jwt-decoder',
    title: 'JWT Decoder',
    shortDesc: 'Decode JSON Web Token headers, payloads, and check expiration timers.',
    fullDesc: 'Inspect JWT structure without sending secret keys or tokens over the internet. View issuer, exp time, and scopes.',
    category: 'developer-code',
    iconName: 'KeyRound',
    tags: ['jwt', 'token', 'decode', 'auth', 'bearer', 'json']
  },
  {
    id: 'uuid-generator',
    title: 'UUID / GUID Generator',
    shortDesc: 'Bulk generate cryptographically secure UUID v4 strings with custom formatting.',
    fullDesc: 'Generate up to 100 random UUIDs with options for hyphens, uppercase, or JSON array output format.',
    category: 'developer-code',
    iconName: 'Fingerprint',
    tags: ['uuid', 'guid', 'v4', 'random', 'generator', 'id']
  },

  // Design, Converters & Generators (21-26)
  {
    id: 'unit-converter',
    title: 'Unit & Measurement Converter',
    shortDesc: 'Convert length, weight, temperature, data storage, and speed units.',
    fullDesc: 'Universal measurement converter supporting metric, imperial, digital data (GB/MB/KB), and temperature.',
    category: 'math-design',
    iconName: 'ArrowRightLeft',
    tags: ['unit', 'converter', 'length', 'weight', 'temperature', 'data', 'speed'],
    isPopular: true
  },
  {
    id: 'css-gradient-shadow-generator',
    title: 'CSS Gradient & Box Shadow Studio',
    shortDesc: 'Visual designer for CSS linear/radial gradients and multi-layer box shadows.',
    fullDesc: 'Customize visual color stops, angle, blur, spread, and inset attributes with instant CSS code snippet output.',
    category: 'math-design',
    iconName: 'Sparkles',
    tags: ['css', 'gradient', 'shadow', 'box-shadow', 'generator', 'ui']
  },
  {
    id: 'qr-code-generator',
    title: 'QR Code Generator & Stylist',
    shortDesc: 'Create custom QR codes for URLs, WiFi networks, text, or vCards with PNG export.',
    fullDesc: 'Generate downloadable high-res QR codes with custom foreground/background colors and error correction settings.',
    category: 'math-design',
    iconName: 'QrCode',
    tags: ['qr', 'qrcode', 'generator', 'barcode', 'wifi', 'url'],
    isPopular: true
  },
  {
    id: 'barcode-generator',
    title: 'Barcode Generator',
    shortDesc: 'Generate 1D barcodes (Code 128, EAN, UPC) for products and inventory.',
    fullDesc: 'Create clean vector barcode graphics on HTML canvas for scanning and download as PNG images.',
    category: 'math-design',
    iconName: 'Scan',
    tags: ['barcode', 'code128', 'ean', 'upc', 'inventory', 'generator']
  },
  {
    id: 'aspect-ratio-calculator',
    title: 'Aspect Ratio Calculator',
    shortDesc: 'Calculate missing dimensions for 16:9, 4:3, 21:9, 1:1, or custom ratio displays.',
    fullDesc: 'Compute proportional image or video dimensions for responsive web design, video editing, and printing.',
    category: 'math-design',
    iconName: 'Maximize',
    tags: ['aspect ratio', 'resolution', '16:9', 'dimensions', 'video', 'image']
  },
  {
    id: 'password-generator',
    title: 'Secure Password Generator',
    shortDesc: 'Generate strong, customizable passwords with entropy score rating.',
    fullDesc: 'Create cryptographically secure passwords or pronounceable passphrases with custom length and special characters.',
    category: 'math-design',
    iconName: 'Shield',
    tags: ['password', 'security', 'generator', 'passphrase', 'random', 'strong'],
    isPopular: true
  },

  // Calculators & Time Tools (27-30)
  {
    id: 'percentage-calculator',
    title: 'Percentage & Discount Calculator',
    shortDesc: 'Calculate percentage of numbers, percentage change, and final discount sale prices.',
    fullDesc: 'Solve percentage problems: X% of Y, percentage increase/decrease, tax addition, and retail discount calculations.',
    category: 'calc-time',
    iconName: 'Percent',
    tags: ['percentage', 'percent', 'discount', 'sale', 'tax', 'math']
  },
  {
    id: 'date-calculator',
    title: 'Date & Duration Calculator',
    shortDesc: 'Calculate exact difference between two dates or add/subtract days from a date.',
    fullDesc: 'Calculate exact years, months, days, hours, and business days between dates or add duration offsets.',
    category: 'calc-time',
    iconName: 'Calendar',
    tags: ['date', 'time', 'duration', 'days', 'calendar', 'age']
  },
  {
    id: 'stopwatch-timer',
    title: 'Stopwatch & Countdown Timer',
    shortDesc: 'Precision stopwatch with lap recording and countdown timer with sound chime alert.',
    fullDesc: 'Track lap times with split breakdown or set custom timers for productivity (Pomodoro mode included).',
    category: 'calc-time',
    iconName: 'Timer',
    tags: ['stopwatch', 'timer', 'clock', 'lap', 'pomodoro', 'countdown']
  },
  {
    id: 'loan-calculator',
    title: 'Loan & EMI Interest Calculator',
    shortDesc: 'Calculate monthly loan EMI payments, total interest, and annual breakdown chart.',
    fullDesc: 'Detailed mortgage and loan payment calculator with interest vs principal amortization summary table.',
    category: 'calc-time',
    iconName: 'Coins',
    tags: ['loan', 'emi', 'mortgage', 'interest', 'calculator', 'finance'],
    isPopular: true
  }
];

export const toolsData = TOOLS;
