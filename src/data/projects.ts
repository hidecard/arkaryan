// Projects data — synced to the live site (arkaryan.net) 2026-12-11.
// Order, titles, descriptions, categories, statuses, roles, periods,
// technologies and links match the live Selected Work section.
// Extracted from src/components/sections/projects.tsx so the homepage
// cards and the /projects/[slug] detail pages share one source of truth.

export interface Project {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  category: string;
  status: string;
  role: string;
  period: string;
  featured: boolean;
  liveDemo?: string;
  source?: string;
  features?: string[];
  detailedDescription: string;
}

export const projects: Project[] = [
{
    title: 'AtuThin',
    slug: 'atuthin',
    description: 'A Myanmar-language learning platform for programming and technology — 385 courses and 39,736 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Education',
    status: 'Active',
    role: 'Founder & Creator',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://www.atuthin.com/',
    detailedDescription: `AtuThin
A Myanmar-language learning platform for programming and technology — 385 courses and 39,736 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses. Built with React 19 and Vite as a static site, with Google sign-in via Firebase and a Flutter app.

Role: Founder & Creator. Status: Active.
Live: https://www.atuthin.com/`
  },
{
    title: 'DB Quick-Browser',
    slug: 'db-quick-browser',
    description: 'A fast, safe local database browser for SQLite, MySQL, PostgreSQL, SQL Server and Oracle, with Redis and MongoDB browsers — grouped navigation, connection home cards, paginated data grid, SQL runner and builder, and three-layer read-only protection, shipped as Windows, Linux and macOS installers with a CLI companion.',
    technologies: ['Go', 'Wails', 'React', 'TypeScript', 'SQLite', 'MySQL', 'PostgreSQL', 'SQL Server', 'Oracle', 'Redis', 'MongoDB'],
    category: 'Developer tools',
    status: 'Open source',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/db-quick-browser/releases/tag/v0.11.0',
    source: 'https://github.com/hidecard/db-quick-browser',
    features: [
      'Schema explorer with lazy-loaded tables, columns, indexes and foreign keys, plus foreign-key quick jump and referenced-by lookup.',
      'Paginated data grid with sort, structured filters and quick search; safe inline editing with SQL preview, a single transaction and affected-row verification.',
      'Multi-tab SQL scratchpad with CodeMirror editor, schema autocomplete, statement splitting, query cancellation, saved queries and history.',
      'Three-layer read-only mode (UI lock, backend rejection and database session lock) so production databases cannot be changed by accident.',
      'Passwords in the OS keyring, connection URL paste, SSH tunnel, CSV import and streaming CSV/JSON/SQL export.',
      'ERD view, schema compare with migration SQL preview, code generation for Laravel, Go and TypeScript, backup/dump and a Ctrl+K command palette.',
      'Released for Windows (installer and portable .exe), Linux (.deb) and macOS (.dmg) through GitHub Actions.'
    ],
    detailedDescription: `DB Quick-Browser
A fast, safe local database browser for SQLite, MySQL and PostgreSQL — built for daily use, opening quickly and making it hard to change the wrong database by accident.

The approach: A Go backend behind a dialect interface keeps SQLite, MySQL and PostgreSQL differences in one place, while the React and TypeScript frontend talks to it through typed Wails bindings. Identifiers are whitelisted against the schema and quoted per dialect, values are always bound parameters, and every mutation is previewed as SQL before it runs in a transaction.

Safety first: Read-only profiles are locked at three layers — the UI, the backend and the database session itself. Passwords live in the OS keyring, never in the app database, and destructive statements need explicit confirmation.

Role: Creator, 2026–Present. Status: Open source, v0.11.0 released for Windows, Linux and macOS (13 release assets including the dbqb CLI, SBOM and checksums; live-tested against 13 database versions in CI).
Live: https://github.com/hidecard/db-quick-browser/releases/tag/v0.11.0
Source: https://github.com/hidecard/db-quick-browser`
  },
{
    title: 'Mm Cut',
    slug: 'mm-cut',
    description: 'A free cross-platform video editor with on-device auto captions, AI background removal and Burmese AI voice — no API, no watermark, for Android, Windows, macOS and Linux.',
    technologies: ['Flutter', 'Dart', 'Rust', 'FFmpeg', 'ONNX'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-cut/releases/tag/v0.1.39',
    source: 'https://github.com/hidecard/mm-cut',
    features: [
      'Timeline video editing with a Flutter interface and a Rust core, built for Android, Windows, macOS and Linux.',
      'On-device Burmese auto captions, AI background removal and Burmese AI voice — no API key and no per-use fee.',
      'Free and open source with no watermark; releases ship APK, EXE, DMG and DEB builds through GitHub Actions.'
    ],
    detailedDescription: `Mm Cut
A free cross-platform video editor with on-device auto captions, AI background removal and Burmese AI voice — no API, no watermark.

Built with a Flutter interface and a Rust core for Android, Windows, macOS and Linux. The AI features run on-device models, so editing works without an API key or per-use fees.

Role: Creator, 2026–Present. Status: Active, v0.1.39 released.
Live: https://github.com/hidecard/mm-cut/releases/tag/v0.1.39
Source: https://github.com/hidecard/mm-cut`
  },
{
    title: 'Mm Speech',
    slug: 'mm-speech',
    description: 'A free offline Burmese language toolkit — dictation, transcription with subtitles, AI voice and Zawgyi/Unicode conversion — with on-device models and no API.',
    technologies: ['Flutter', 'Dart', 'Rust', 'ONNX'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-speech/releases/tag/v0.3.0',
    source: 'https://github.com/hidecard/mm-speech',
    features: [
      'Dictate: offline Burmese speech-to-text with on-device models.',
      'Transcribe: audio and video to text and subtitles, with subtitle burn-in.',
      'Speak: Burmese text-to-speech with multiple voices, plus Zawgyi/Unicode conversion.',
      'One Flutter interface with a Rust core for Android, Windows, macOS and Linux — no API key needed.'
    ],
    detailedDescription: `Mm Speech
A free offline Burmese language toolkit — dictation, transcription with subtitles, AI voice and Zawgyi/Unicode conversion.

Built with a Flutter interface and a Rust core for Android, Windows, macOS and Linux. Speech models run on-device, so it works offline with no API key.

Role: Creator, 2026–Present. Status: Active, v0.3.0 test release.
Live: https://github.com/hidecard/mm-speech/releases/tag/v0.3.0
Source: https://github.com/hidecard/mm-speech`
  },
{
    title: 'Mm AI Train Engine',
    slug: 'mm-ai-train-engine',
    description: 'A free offline AI training engine and CLI written from scratch in pure Rust — tensor, autodiff, MLP, Transformer and CNN training with custom model output, no framework and no API key.',
    technologies: ['Rust', 'CLI', 'Flutter'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-ai-train-engine/releases/tag/v0.3.0',
    source: 'https://github.com/hidecard/mm-ai-train-engine',
    features: [
      'Pure Rust, std-only core built from scratch: tensors, automatic differentiation and optimizers such as AdamW.',
      'Trains MLP, Transformer and CNN (conv2d/maxpool) models from CSV and numeric JSONL data.',
      'Custom model output definition and save (binary/JSON), export a trained model and reuse it as a bot.',
      'CLI (train/predict/inspect/demo/export/bot) plus a Flutter Train + Bot app for Android, Windows, macOS and Linux.'
    ],
    detailedDescription: `Mm AI Train Engine
A free offline AI training engine and CLI written from scratch in pure Rust — no framework, no API key.

The engine itself is the project: tensors, automatic differentiation, MLP, Transformer and CNN training implemented by hand in std-only Rust. Train from CSV or numeric JSONL with a custom output definition, save and export the model, then reuse it as a bot from the CLI or the Flutter Train + Bot app.

Role: Creator, 2026–Present. Status: Active, v0.3.0 released.
Live: https://github.com/hidecard/mm-ai-train-engine/releases/tag/v0.3.0
Source: https://github.com/hidecard/mm-ai-train-engine`
  },
{
    title: 'ZAP Lang',
    slug: 'zap-lang',
    description: 'A fast, expressive programming language and developer tool with a Rust runtime, dynamic typing and a self-hosting compiler toolchain.',
    technologies: ['Rust', 'Compiler', 'CLI', 'TypeScript'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator & Lead Developer',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://zap-lang.hidecard1500.workers.dev',
    source: 'https://github.com/hidecard/zap',
    detailedDescription: `ZAP Lang
A fast, expressive programming language and developer tool with a Rust runtime, dynamic typing and a self-hosting compiler toolchain.

Role: Creator & Lead Developer, 2024–Present. Status: Active.
Live: https://zap-lang.hidecard1500.workers.dev
Source: https://github.com/hidecard/zap
Also published on the VS Code Marketplace.`
  },
{
    title: 'CortexEnv',
    slug: 'cortexenv',
    description: 'A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits.',
    technologies: ['Rust', 'Wasmtime', 'WebAssembly', 'Security'],
    category: 'Security / AI',
    status: 'Open source',
    role: 'Creator',
    period: '2024–Present',
    featured: true,
    source: 'https://github.com/hidecard/CortexEnv',
    detailedDescription: `CortexEnv
A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits.

Role: Creator, 2024–Present. Status: Open source.
Source: https://github.com/hidecard/CortexEnv`
  },
{
    title: 'YBS AI',
    slug: 'ybs-ai',
    description: 'An intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts.',
    technologies: ['Flutter', 'Dart', 'Gemini AI', 'SQLite'],
    category: 'AI / Product',
    status: 'Play Store',
    role: 'Founder',
    period: '2023–Present',
    featured: true,
    liveDemo: 'https://play.google.com/store/apps/details?id=net.arkaryan.ybs_ai',
    source: 'https://github.com/hidecard/YBS-AI-App',
    detailedDescription: `YBS AI
An intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts.

Role: Founder, 2023–Present. Status: Play Store.
Live: Google Play (net.arkaryan.ybs_ai)
Source: https://github.com/hidecard/YBS-AI-App
Route data: https://github.com/hidecard/yangon-ybs-guide`
  },
{
    title: 'WeCare',
    slug: 'wecare',
    description: 'A charitable web application built for supporting underprivileged street elders in Myanmar with transparent financial tracking.',
    technologies: ['Laravel', 'React', 'MySQL', 'Tailwind'],
    category: 'Social / Web',
    status: 'Launched',
    role: 'Full-stack Developer',
    period: '2022–2023',
    featured: true,
    liveDemo: 'https://wecare.spacetikapp.com',
    source: 'https://github.com/hidecard/WeCare_MM',
    detailedDescription: `WeCare
A charitable web application built for supporting underprivileged street elders in Myanmar with transparent financial tracking.

Role: Full-stack Developer, 2022–2023. Status: Launched.
Live: https://wecare.spacetikapp.com
Source: https://github.com/hidecard/WeCare_MM`
  },
{
    title: 'SmartZay',
    slug: 'smartzay',
    description: 'A SaaS e-commerce marketplace platform for sellers and buyers featuring custom product attributes, POS integration and P2P chat.',
    technologies: ['Laravel', 'Inertia.js', 'MySQL', 'Vue'],
    category: 'E-Commerce',
    status: 'Launched',
    role: 'Lead Developer',
    period: '2023–2024',
    featured: true,
    liveDemo: 'https://easyzaymm.com',
    detailedDescription: `SmartZay
A SaaS e-commerce marketplace platform for sellers and buyers featuring custom product attributes, POS integration and P2P chat.

Role: Lead Developer, 2023–2024. Status: Launched.
Live: https://easyzaymm.com`
  },
{
    title: 'MM Match',
    slug: 'mm-match',
    description: 'A Telegram dating bot with swipe functionality, built for reliable scale and a playful user experience.',
    technologies: ['Node.js', 'Telegram', 'Turso', 'SQLite'],
    category: 'Bot / Platform',
    status: 'Active',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://t.me/mmcupid_bot',
    source: 'https://github.com/hidecard/mm-match',
    detailedDescription: `MM Match
A Telegram dating bot with swipe functionality, built for reliable scale and a playful user experience.

Role: Creator, 2022–Present. Status: Active.
Live: https://t.me/mmcupid_bot
Source: https://github.com/hidecard/mm-match`
  },
{
    title: 'MM Career AI',
    slug: 'mm-career-ai',
    description: 'A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.',
    technologies: ['TypeScript', 'AI', 'Vite', 'Tailwind'],
    category: 'AI / Product',
    status: 'Beta',
    role: 'Founder',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://mm-career-ai.vercel.app/',
    source: 'https://github.com/hidecard/mm-career-ai',
    features: [
      'Skill and interest assessment with suggested tags and personalized career matches.',
      'Multi-stage learning roadmaps, skill-gap analysis and curated learning resources.',
      'Myanmar job suggestions, AI interview practice and a resume builder with PDF export.',
      'A Burmese-language AI mentor for career and technology questions.'
    ],
    detailedDescription: `MM Career AI
A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.

The problem: Career exploration can be difficult when people have skills and interests but lack a clear way to compare possible roles, identify skill gaps, or decide what to learn next. The project focuses on making that guidance accessible in Burmese.

The approach: One guided flow connects a skills-and-interests assessment to an AI-generated career guide, learning roadmap, related job suggestions, interview practice, a resume builder and an AI mentor.

Role: Founder, 2024–Present. Status: Beta.
Live: https://mm-career-ai.vercel.app/
Source: https://github.com/hidecard/mm-career-ai`
  },
{
    title: 'Zap VS Code Ext',
    slug: 'zap-vs-code-ext',
    description: 'Official Visual Studio Code syntax highlighting and language extension for the ZAP programming language.',
    technologies: ['TypeScript', 'VS Code API', 'tmLanguage'],
    category: 'Developer tools',
    status: 'Published',
    role: 'Creator',
    period: '2023–Present',
    featured: true,
    detailedDescription: `Zap VS Code Ext
Official Visual Studio Code syntax highlighting and language extension for the ZAP programming language.

Role: Creator, 2023–Present. Status: Published.`
  },
{
    title: 'Code Notes Manager',
    slug: 'code-notes-manager',
    description: 'A developer-focused VS Code extension for organizing code snippets, learning notes and documentation.',
    technologies: ['TypeScript', 'VS Code API'],
    category: 'Tool',
    status: 'Published',
    role: 'Creator',
    period: '2023–Present',
    featured: true,
    detailedDescription: `Code Notes Manager
A developer-focused VS Code extension for organizing code snippets, learning notes and documentation.

Role: Creator, 2023–Present. Status: Published.`
  },
{
    title: 'OneKit Library',
    slug: 'onekit',
    description: 'A lightweight JavaScript library published on npm for DOM manipulation, animation, reactive state and routing.',
    technologies: ['JavaScript', 'ES Modules', 'DOM'],
    category: 'Library',
    status: 'npm',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://www.npmjs.com/package/onekit-js',
    source: 'https://github.com/hidecard/onekit-js',
    detailedDescription: `OneKit Library
A lightweight JavaScript library published on npm for DOM manipulation, animation, reactive state and routing.

Role: Creator, 2022–Present. Status: npm.
Live: https://www.npmjs.com/package/onekit-js
Source: https://github.com/hidecard/onekit-js`
  },
{
    title: 'CSS-Labs Playground',
    slug: 'css-labs',
    description: 'An interactive CSS learning playground with live preview, grid/flexbox visualizers and code generation.',
    technologies: ['React', 'CSS', 'Education'],
    category: 'Education',
    status: 'Free',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://css-labs.vercel.app/',
    detailedDescription: `CSS-Labs Playground
A live playground for learning Flexbox and Grid with preview, code generation and practical experiments.

Role: Creator, 2022–Present. Status: Free.
Live: https://css-labs.vercel.app/`
  },
{
    title: 'Solo VPN',
    slug: 'solo-vpn',
    description: 'A native Android VPN application focused on secure protocols, encryption and high-performance connectivity.',
    technologies: ['Java', 'OpenVPN', 'Android SDK'],
    category: 'Mobile',
    status: 'Archived',
    role: 'Android Developer',
    period: '2021–2022',
    featured: true,
    detailedDescription: `Solo VPN
A native Android VPN application focused on secure protocols, encryption and high-performance connectivity.

Role: Android Developer, 2021–2022. Status: Archived.`
  },
{
    title: 'KG English App',
    slug: 'kg-english',
    description: 'A gamified English learning app for young students with audio, animation and approachable lessons.',
    technologies: ['Flutter', 'Dart', 'SQLite'],
    category: 'Mobile',
    status: 'Archived',
    role: 'Mobile Developer',
    period: '2021–2022',
    featured: true,
    detailedDescription: `KG English App
A gamified English learning app for young students with audio, animation and approachable lessons.

Role: Mobile Developer, 2021–2022. Status: Archived.`
  },
{
    title: 'Security Labs',
    slug: 'security-labs',
    description: 'An interactive cybersecurity learning platform designed around practical labs and curated resources.',
    technologies: ['Next.js', 'Prisma', 'Security', 'PostgreSQL'],
    category: 'Education',
    status: 'Active',
    role: 'Founder & Instructor',
    period: '2020–Present',
    featured: true,
    source: 'https://github.com/hidecard/CyberSec-Lab',
    detailedDescription: `Security Labs
An interactive cybersecurity learning platform designed around practical labs and curated resources.

Role: Founder & Instructor, 2020–Present. Status: Active.
Source: https://github.com/hidecard/CyberSec-Lab`
  }
];

/** Slugs that have their own static route folder under src/app/projects/. */
export const staticProjectSlugs = [
  'css-labs',
  'dwmblurglass',
  'exam-system',
  'kg-english',
  'mm-career-ai',
  'mm-match',
  'onekit',
  'photobooth',
  'programming-keyboard-trainer',
  'security-labs',
  'solo-vpn',
  'ybs-ai',
  'yha-ai',
];

/** Project slugs served by the dynamic src/app/projects/[slug] route. */
export const dynamicProjectSlugs = projects
  .map((project) => project.slug)
  .filter((slug) => !staticProjectSlugs.includes(slug));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Detail-page path for a project. Every project in the data has a slug,
 * so this always returns a real /projects/<slug> path — never '#'.
 */
export function getDetailPath(project: Project): string {
  return `/projects/${project.slug}`;
}
