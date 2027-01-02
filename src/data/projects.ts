// Projects data — 32 cards, Jan 1 evening refresh 2027-01-01 (Mm Shop POS v1.6.1; Solo VPN card updated to the 2027 Flutter + Cloudflare Worker project, tag v0.1.12 on GitHub; ShotVerdict v3.5.0, Mm Freefall v1.3.1, Mm AI Train Engine v3.1.1, Flutter UI Peek v0.4.0 — verified 2027-01-01).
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
  image?: string;
  liveDemo?: string;
  source?: string;
  features?: string[];
  detailedDescription: string;
}

export const projects: Project[] = [
{
    title: 'AtuThin',
    slug: 'atuthin',
    image: '/projects/atuthin.webp',
    description: 'A Myanmar-language learning platform for programming and technology — 396 courses and 40,133 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses, plus the Mm Exam, Mm Lang Exam, Mm Code and Mm Kids Code ecosystem apps.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Education',
    status: 'Active',
    role: 'Founder & Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://www.atuthin.com/',
    detailedDescription: `AtuThin
A Myanmar-language learning platform for programming and technology — 396 courses and 40,133 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses, plus the Mm Exam, Mm Lang Exam, Mm Code and Mm Kids Code ecosystem apps. Built with React 19 and Vite as a static site, with Google sign-in via Firebase and a Flutter app.

Role: Founder & Creator. Status: Active.
Live: https://www.atuthin.com/`
  },
{
    title: 'Database Engineering Studio',
    slug: 'db-quick-browser',
    image: '/projects/db-quick-browser.webp',
    description: 'Design. Query. Compare. Engineer. A professional database engineering desktop platform for SQLite, MySQL, PostgreSQL, SQL Server and Oracle, with Redis and MongoDB browsers — grouped navigation, connection home cards, paginated data grid, SQL runner and builder, and three-layer read-only protection, shipped as Windows, Linux and macOS installers with a CLI companion (v1.1.5).',
    technologies: ['Go', 'Wails', 'React', 'TypeScript', 'SQLite', 'MySQL', 'PostgreSQL', 'SQL Server', 'Oracle', 'Redis', 'MongoDB'],
    category: 'Developer tools',
    status: 'Open source',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/db-quick-browser/releases/tag/v1.1.5',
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
    detailedDescription: `Database Engineering Studio
Design. Query. Compare. Engineer. A professional, safe-by-default database engineering platform for SQLite, MySQL and PostgreSQL — built for daily use, opening quickly and making it hard to change the wrong database by accident.

The approach: A Go backend behind a dialect interface keeps SQLite, MySQL and PostgreSQL differences in one place, while the React and TypeScript frontend talks to it through typed Wails bindings. Identifiers are whitelisted against the schema and quoted per dialect, values are always bound parameters, and every mutation is previewed as SQL before it runs in a transaction.

Safety first: Read-only profiles are locked at three layers — the UI, the backend and the database session itself. Passwords live in the OS keyring, never in the app database, and destructive statements need explicit confirmation.

Role: Creator, 2026–Present. Status: Open source, v1.1.5 released for Windows, Linux and macOS (14 release assets including the dbes CLI, SBOM and checksums; live-tested against 13 database versions in CI).
Live: https://github.com/hidecard/db-quick-browser/releases/tag/v1.1.5
Source: https://github.com/hidecard/db-quick-browser`
  },
{
    title: 'Mm Cut',
    slug: 'mm-cut',
    image: '/projects/mm-cut.webp',
    description: 'A free cross-platform video editor with on-device auto captions, AI background removal and Burmese AI voice — no API, no watermark, for Android, Windows, macOS and Linux (v0.8.0).',
    technologies: ['Flutter', 'Dart', 'Rust', 'FFmpeg', 'ONNX'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-cut/releases/tag/v0.8.0',
    source: 'https://github.com/hidecard/mm-cut',
    features: [
      'Timeline video editing with a Flutter interface and a Rust core, built for Android, Windows, macOS and Linux.',
      'On-device Burmese auto captions, AI background removal and Burmese AI voice — no API key and no per-use fee.',
      'Chroma key, masks, easing curves and Burmese captions (v0.8.0).',
      'Free and open source with no watermark; releases ship APK, EXE, DMG and DEB builds through GitHub Actions. Preview is an approximation; some builds are unsigned/self-signed.'
    ],
    detailedDescription: `Mm Cut
A free cross-platform video editor with on-device auto captions, AI background removal and Burmese AI voice — no API, no watermark.

Built with a Flutter interface and a Rust core for Android, Windows, macOS and Linux. The AI features run on-device models, so editing works without an API key or per-use fees.

Role: Creator, 2026–Present. Status: Active, v0.8.0 released (22 assets). Note: preview is an approximation of the final render, and some builds are unsigned or self-signed.
Live: https://github.com/hidecard/mm-cut/releases/tag/v0.8.0
Source: https://github.com/hidecard/mm-cut`
  },
{
    title: 'Mm Speech',
    slug: 'mm-speech',
    description: 'A free offline Burmese language toolkit — dictation, transcription with subtitles, AI voice, Zawgyi/Unicode conversion, subtitle tools and a PDF reader — with on-device models and no API (v1.2.1).',
    technologies: ['Flutter', 'Dart', 'Rust', 'ONNX'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-speech/releases/tag/v1.2.1',
    source: 'https://github.com/hidecard/mm-speech',
    features: [
      'Dictate: offline Burmese speech-to-text with on-device models.',
      'Transcribe: audio and video to text and subtitles, with subtitle burn-in.',
      'Speak: Burmese text-to-speech with multiple voices, plus Zawgyi/Unicode conversion.',
      'Convert and Subtitle tools, plus a PDF reader (v1.2.1).',
      'One Flutter interface with a Rust core for Android, Windows, macOS and Linux — no API key needed.'
    ],
    detailedDescription: `Mm Speech
A free offline Burmese language toolkit — dictation, transcription with subtitles, AI voice, Zawgyi/Unicode conversion, subtitle tools and a PDF reader.

Built with a Flutter interface and a Rust core for Android, Windows, macOS and Linux. Speech models run on-device, so it works offline with no API key.

Role: Creator, 2026–Present. Status: Active, v1.2.1 released.
Live: https://github.com/hidecard/mm-speech/releases/tag/v1.2.1
Source: https://github.com/hidecard/mm-speech`
  },
{
    title: 'Mm AI Train Engine',
    slug: 'mm-ai-train-engine',
    description: 'A free offline AI training engine and CLI written from scratch in pure Rust — tensor, autodiff, MLP, Transformer and CNN training with custom model output, no framework and no API key (v3.1.1).',
    technologies: ['Rust', 'CLI', 'Flutter'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-ai-train-engine/releases/tag/v3.1.1',
    source: 'https://github.com/hidecard/mm-ai-train-engine',
    features: [
      'Pure Rust, std-only core built from scratch: tensors, automatic differentiation and optimizers such as AdamW.',
      'Trains MLP, Transformer and CNN (conv2d/maxpool) models from CSV, numeric JSONL, SQLite, PDF text and PNG/PGM/PPM images.',
      'Custom model output definition and save (binary/JSON/GGUF), export a trained model and reuse it as a bot.',
      'CLI (train/predict/inspect/demo/export/bot) plus a Flutter Train + Bot app for Android, Windows, macOS and Linux.'
    ],
    detailedDescription: `Mm AI Train Engine
A free offline AI training engine and CLI written from scratch in pure Rust — no framework, no API key.

The engine itself is the project: tensors, automatic differentiation, MLP, Transformer and CNN training implemented by hand in std-only Rust. Train from CSV or numeric JSONL with a custom output definition, save and export the model, then reuse it as a bot from the CLI or the Flutter Train + Bot app.

Role: Creator, 2026–Present. Status: Active, v3.1.1 released.
Live: https://github.com/hidecard/mm-ai-train-engine/releases/tag/v3.1.1
Source: https://github.com/hidecard/mm-ai-train-engine`
  },
{
    title: 'Zepa',
    slug: 'zepa-lang',
    image: '/projects/zepa-lang.webp',
    description: 'Zepa (ဇီပါ), formerly Zap — a programming language with a Rust compiler, VM and toolchain (.zp files), v2.15.0 on Linux and Windows only (macOS pending, partial B4), 79-package registry with `web` 0.3.0 and `auth` 0.2.0, VS Code extension, SDKs and a browser playground (Zepa Studio). `http_serve` is on master for v2.15, not in v2.14.0. The CLI is the Rust reference implementation.',
    technologies: ['Rust', 'Compiler', 'CLI', 'TypeScript'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator & Lead Developer',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://zepalang-dev.github.io/zepa-studio/',
    source: 'https://github.com/hidecard/zepa',
    detailedDescription: `Zepa
Zepa (ဇီပါ), formerly Zap — a programming language with a Rust compiler, VM and toolchain (.zp files). Partial B4 on Linux and Windows; latest release v2.15.0 (Linux and Windows only, macOS pending). The CLI is the Rust reference implementation (self-hosting is a goal, not a current claim). Includes a VS Code extension and SDKs.

Role: Creator & Lead Developer, 2024–Present. Status: Active.
Live: https://zepalang-dev.github.io/zepa-studio/ (Zepa Studio WASM playground)
Docs: https://zepalang-dev.github.io/Zepa-Docs/
Source: https://github.com/hidecard/zepa
Also published on the VS Code Marketplace.`
  },
{
    title: 'CortexEnv',
    slug: 'cortexenv',
    description: 'A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits. Phase 29 added the multi-node worker pool and autoscaling; Phase 33 is current (external beta NOT passed); Phase 30 added the Redis queue and Tauri desktop shell (real-Redis and native-build paths unverified). External beta gate still in progress — not a hostile-code boundary yet.',
    technologies: ['Rust', 'Wasmtime', 'WebAssembly', 'Security'],
    category: 'Security / AI',
    status: 'Open source',
    role: 'Creator',
    period: '2024–Present',
    featured: true,
    source: 'https://github.com/hidecard/CortexEnv',
    detailedDescription: `CortexEnv
A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits.

Phase 30: multi-node worker pool with exactly-once delivery, autoscaling, multi-region/residency, GPU/ML profiles and vertical labs. The external beta gate has not passed yet — security review, staging and pilot evidence are still in progress.

Role: Creator, 2024–Present. Status: Open source, Phase 30 (beta gate in progress).
Source: https://github.com/hidecard/CortexEnv`
  },
{
    title: 'YBS AI',
    slug: 'ybs-ai',
    image: '/projects/ybs-ai.webp',
    description: 'Yangon YBS Guide (YBS AI) v3.7.0 — an intelligent bus route guide for Yangon with offline routes, nearest stops, NFC card reading, BFS routing and Burmese voice alerts.',
    technologies: ['Flutter', 'Dart', 'Gemini AI', 'SQLite'],
    category: 'AI / Product',
    status: 'Play Store',
    role: 'Founder & Creator',
    period: '2025–Present',
    featured: true,
    liveDemo: 'https://play.google.com/store/apps/details?id=net.arkaryan.ybs_ai',
    source: 'https://github.com/hidecard/YBS-AI-App',
    detailedDescription: `YBS AI
An intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts.

Role: Founder & Creator, 2025–Present. Status: Play Store, v3.7.0.
Live: Google Play (net.arkaryan.ybs_ai)
Source: https://github.com/hidecard/YBS-AI-App
Route data: https://github.com/hidecard/yangon-ybs-guide`
  },
{
    title: 'Mm Exam',
    slug: 'mm-exam',
    image: '/projects/mm-exam.webp',
    description: 'Offline Burmese GED + Grade 12 exam preparation — lessons, diagrams, mocks and weak-topic drills, part of the AtuThin ecosystem (v1.6.0).',
    technologies: ['Flutter', 'Dart', 'SQLite'],
    category: 'Education',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://www.atuthin.com/mm-exam/',
    detailedDescription: `Mm Exam
Offline Burmese GED + Grade 12 exam preparation with lessons, diagrams, mock exams and weak-topic drills. Part of the AtuThin ecosystem; own-written material in old-question style.

Role: Creator, 2026–Present. Status: Active, v1.6.0 released for Android and Windows.
Live: https://www.atuthin.com/mm-exam/`
  },
{
    title: 'Mm Lang Exam',
    slug: 'mm-lang-exam',
    image: '/projects/mm-lang-exam.webp',
    description: 'Offline Burmese language-exam preparation for Korean, Japanese, English and Chinese — lessons, vocabulary and mock exams by level (v0.5.0), part of the AtuThin ecosystem.',
    technologies: ['Flutter', 'Dart', 'SQLite'],
    category: 'Education',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://www.atuthin.com/mm-lang-exam/',
    detailedDescription: `Mm Lang Exam
Offline Burmese language-exam preparation for Korean, Japanese, English and Chinese, organised by level with lessons, vocabulary and mock exams. Part of the AtuThin ecosystem.

Role: Creator, 2026–Present. Status: Active, v0.5.0 released for Android and Windows.
Live: https://www.atuthin.com/mm-lang-exam/`
  },
{
    title: 'Mm Code',
    slug: 'mm-code',
    description: 'Offline Burmese coding playground for Python, JavaScript, HTML/CSS and SQL — exercises with auto-check and Burmese error explanations (v1.5.0), part of the AtuThin ecosystem.',
    technologies: ['Flutter', 'Dart', 'Pyodide'],
    category: 'Education',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-code/releases/tag/v1.5.0',
    source: 'https://github.com/hidecard/mm-code',
    detailedDescription: `Mm Code
Offline Burmese coding playground for Python, JavaScript, HTML/CSS and SQL, with exercises, auto-check and Burmese error explanations. Part of the AtuThin ecosystem.

Role: Creator, 2026–Present. Status: Active, v1.5.0 released.
Live: https://github.com/hidecard/mm-code/releases/tag/v1.5.0
Source: https://github.com/hidecard/mm-code`
  },
{
    title: 'Mm Kids Code',
    slug: 'mm-kids-code',
    image: '/projects/mm-kids-code.webp',
    description: 'Block coding for kids, Burmese-first with English — fully offline lessons and challenges that lead into Mm Code (v1.2.0), part of the AtuThin ecosystem.',
    technologies: ['Flutter', 'Dart'],
    category: 'Education',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-kids-code/releases/tag/v1.2.0',
    source: 'https://github.com/hidecard/mm-kids-code',
    detailedDescription: `Mm Kids Code
Block coding for kids, Burmese-first with English, fully offline. Lessons and challenges form a ladder into Mm Code. Part of the AtuThin ecosystem.

Role: Creator, 2026–Present. Status: Active, v1.2.0 released.
Live: https://github.com/hidecard/mm-kids-code/releases/tag/v1.2.0
Source: https://github.com/hidecard/mm-kids-code`
  },
{
    title: 'Mm Shop POS',
    slug: 'mm-shop-pos',
    description: 'Burmese POS, inventory and credit ledger for Myanmar small shops — Flutter for Android, Windows and macOS, fully offline (v1.6.1).',
    technologies: ['Flutter', 'Dart', 'SQLite'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    detailedDescription: `Mm Shop POS
Burmese point-of-sale, inventory and credit ledger for Myanmar small shops. Flutter for Android, Windows and macOS, fully offline, with receipt printing.

Role: Creator, 2026–Present. Status: Active, v1.6.1 released for Android, Windows and macOS.`
  },
{
    title: 'Zepa Studio',
    slug: 'zepa-studio',
    image: '/projects/zepa-studio.webp',
    description: 'Browser playground for the Zepa language — real WASM evaluator (pinned v2.14.0) in a Web Worker, 88 mirror entries and the official 79-package registry, no install needed.',
    technologies: ['WebAssembly', 'Rust', 'TypeScript'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://zepalang-dev.github.io/zepa-studio/',
    source: 'https://github.com/ZepaLang-Dev/zepa-studio',
    detailedDescription: `Zepa Studio
Browser playground for the Zepa language: a real WASM evaluator running in a Web Worker, runnable examples and the official package registry.

Role: Creator, 2026–Present. Status: Active, live on the web.
Live: https://zepalang-dev.github.io/zepa-studio/
Docs: https://zepalang-dev.github.io/Zepa-Docs/
Source: https://github.com/ZepaLang-Dev/zepa-studio`
  },
{
    title: 'Codexa Scanner',
    slug: 'codexa-scanner',
    image: '/projects/codexa-scanner.webp',
    description: 'Security scanner with an English/Myanmar playbook linked to AtuThin lessons — Go + Wails desktop app for Windows and Linux (v1.7.0).',
    technologies: ['Go', 'Wails', 'React', 'TypeScript'],
    category: 'Security / AI',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/codexa-scanner/releases/tag/v1.7.0',
    source: 'https://github.com/hidecard/codexa-scanner',
    detailedDescription: `Codexa Scanner
Security scanner with an English/Myanmar playbook linked to AtuThin lessons, built with Go and Wails.

Role: Creator, 2026–Present. Status: Active, v1.7.0 released for Windows and Linux.
Live: https://github.com/hidecard/codexa-scanner/releases/tag/v1.7.0
Source: https://github.com/hidecard/codexa-scanner`
  },
{
    title: 'Zap Ai Tool',
    slug: 'zap-ai-tool',
    image: '/projects/zap-ai-tool.webp',
    description: 'On-device AI assistant tool with local Qwen models — free, no API key, Windows/Linux installers (v0.4.0, unsigned). Name kept as Zap Ai Tool.',
    technologies: ['GGUF', 'Local LLM', 'CLI'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/Zap-Ai-Tool/releases/tag/v0.4.0',
    source: 'https://github.com/hidecard/Zap-Ai-Tool',
    detailedDescription: `Zap Ai Tool
On-device AI assistant tool running local Qwen models, free and cross-platform with no API key. (Name kept as Zap Ai Tool; not part of the Zepa rename.)

Role: Creator, 2026–Present. Status: Active, v0.4.0 released.
Live: https://github.com/hidecard/Zap-Ai-Tool/releases/tag/v0.4.0
Source: https://github.com/hidecard/Zap-Ai-Tool`
  },
{
    title: 'Mm NayNan',
    slug: 'mm-naynan',
    description: 'Myanmar astrology web app (နေ့နံ) — daily, monthly and yearly readings by day sign, Mahabote chart, numerology, tarot, dream dictionary and Myanmar calendar tools, live on the web (v1.7).',
    technologies: ['React', 'Vite', 'TypeScript', 'Turso', 'Vercel'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://mm-naynan.vercel.app',
    source: 'https://github.com/hidecard/mm-naynan',
    features: [
      'Eight Myanmar day signs (Wednesday afternoon = Rahu) with daily, monthly and yearly readings across seven life categories.',
      'Traditional Mahabote seven-house chart, numerology (phone, name, life path, house and car), compatibility and a Myanmar calendar converter.',
      '78-card tarot (1/3/5-card, love/work/money, yes/no), a 220-entry dream dictionary, baby names and auspicious-day tools.',
      'React + Vite + TypeScript with Turso (libSQL) through Vercel serverless API routes; Pro lifetime tier with an admin approval dashboard.'
    ],
    detailedDescription: `Mm NayNan
Myanmar astrology web app (နေ့နံ) with daily, monthly and yearly readings by day sign, a traditional Mahabote chart, numerology, tarot, a dream dictionary and Myanmar calendar tools.

Built with React, Vite and TypeScript, with Turso (libSQL) behind Vercel serverless API routes. A Pro lifetime tier is approved through an admin dashboard.

Role: Creator, 2026–Present. Status: Active, v1.7 live on the web.
Live: https://mm-naynan.vercel.app
Source: https://github.com/hidecard/mm-naynan`
  },
{
    title: 'Mm Freefall',
    slug: 'mm-freefall',
    description: 'Voice-and-screen agent — talk and it plans, confirms and clicks: Flutter app with a Go brain, Rust safety core and Zepa (.zp) packs, for Android, Windows and macOS (v1.1.0).',
    technologies: ['Flutter', 'Go', 'Rust', 'Zepa'],
    category: 'AI / Product',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/mm-freefall/releases/tag/v1.1.0',
    source: 'https://github.com/hidecard/mm-freefall',
    features: [
      'Dry-run, Guide, Background and Drive modes with instant English/Myanmar switching and a demo planner.',
      'Live turn-based voice/screen sessions with a companion overlay, Esc-twice/touch pause and per-app notes that never disable confirmations.',
      'Go brain (serve/doctor/demo) plus a Rust core for the safety gate, grammar and protocol; Zepa .zp packs run via WASM.',
      'Go MCP server (6 tools) behind the same safety gate; builds are unsigned and screen capture is one-shot.'
    ],
    detailedDescription: `Mm Freefall
Voice-and-screen agent: talk and it plans, confirms and clicks. A Flutter app with a Go brain, a Rust safety core and Zepa (.zp) packs, for Android, Windows and macOS.

Safety first: consequential actions need confirmation, per-app notes never disable confirms, and the MCP server runs behind the same gate. Builds are unsigned and screen capture is one-shot.

Role: Creator, 2026–Present. Status: Active, v1.1.0 released for Android, Windows and macOS.
Live: https://github.com/hidecard/mm-freefall/releases/tag/v1.1.0
Source: https://github.com/hidecard/mm-freefall`
  },
{
    title: 'ShotVerdict',
    slug: 'shotverdict',
    description: 'Visual QA CLI for AI-built apps — screenshots checked for tofu glyphs, line clipping and font fallback in complex scripts, plus passive web security checks (v3.5.0, npm shotverdict).',
    technologies: ['TypeScript', 'Playwright', 'CLI', 'MCP'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://www.npmjs.com/package/shotverdict',
    source: 'https://github.com/hidecard/shotverdict',
    features: [
      'Complex-script wedge: tofu-glyph, line-clipping and font-fallback detection that screenshot diffs miss.',
      'Chromium, Firefox and WebKit plus Storybook support, font-scale and focus-visible checks, including multi-page docs, Tamil/Sinhala coverage and SvelteKit/Nuxt recipes.',
      'Passive web security checks alongside visual QA — a scanner, not a penetration test.',
      'Ships as an npm CLI with a GitHub Action, an agent skill and an MCP server; docs in English and Myanmar.'
    ],
    detailedDescription: `ShotVerdict
Visual QA CLI for AI-built apps: screenshots checked for tofu glyphs, line clipping and font fallback in complex scripts, plus passive web security checks.

Built with TypeScript and Playwright, published on npm with a GitHub Action, an agent skill and an MCP server. Honest limit: tofu detection measures the checking machine's fonts, and the security side is passive, not a penetration test.

Role: Creator, 2026–Present. Status: Active, v3.5.0 on npm.
Live: https://www.npmjs.com/package/shotverdict
Source: https://github.com/hidecard/shotverdict`
  },
{
    title: 'Flutter UI Peek',
    slug: 'flutter-ui-peek',
    image: '/projects/flutter-ui-peek.webp',
    description: 'Preview registered Flutter screens in a phone frame inside VS Code, no emulator — manual screen register, device frames, all-devices grid and screenshot export (v0.4.0, VS Code Marketplace).',
    technologies: ['Flutter', 'Dart', 'TypeScript', 'VS Code API'],
    category: 'Developer tools',
    status: 'Published',
    role: 'Creator',
    period: '2027–Present',
    featured: true,
    liveDemo: 'https://marketplace.visualstudio.com/items?itemName=ArkarYan.flutter-ui-peek',
    source: 'https://github.com/hidecard/flutter-ui-peek',
    features: [
      'Manual screen register (no auto-detect in V1): preview real Flutter screens in a phone frame beside your code, with save-to-reload and auto-refresh.',
      'Frame designs — punch-hole, Dynamic Island, notch, minimal or none — plus frame colors, fit zoom, device sizes, light/dark and text scale.',
      'All-devices grid, screenshot PNG export and an overflow explanation card for the yellow/black stripes.',
      'Setup command generates the preview harness without overwriting files and detects your app widget from lib/main.dart.',
      'Honest limit: not an emulator replacement — native plugins need mocks and the final test is on a real phone.'
    ],
    detailedDescription: `Flutter UI Peek
Preview registered Flutter screens in a phone frame inside VS Code, without an emulator. Screens are registered manually, rendered with Flutter Web at real device sizes, and refreshed on save.

Frame designs (punch-hole, Dynamic Island, notch, minimal, none), fit zoom, an all-devices grid, screenshot PNG export and overflow guidance make phone layout problems visible while coding. Native plugins need mocks; final testing still belongs on a real phone.

Role: Creator, 2027–Present. Status: Published, v0.4.0 on the VS Code Marketplace (ArkarYan.flutter-ui-peek).
Live: https://marketplace.visualstudio.com/items?itemName=ArkarYan.flutter-ui-peek
Source: https://github.com/hidecard/flutter-ui-peek`
  },
{
    title: 'Zepa Skills + MCP',
    slug: 'zepa-skills',
    description: 'Agent skills and an MCP server for the Zepa language — 4 skills (zepa, zepa-web, zepa-packages, zepa-debug) plus a Rust stdio MCP server with 9 tools including sandboxed zepa_run (v0.3.1).',
    technologies: ['Rust', 'MCP', 'Zepa', 'Agent Skills'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator',
    period: '2026–Present',
    featured: true,
    liveDemo: 'https://github.com/ZepaLang-Dev/zepa-skills/releases/tag/v0.3.1',
    source: 'https://github.com/ZepaLang-Dev/zepa-skills',
    features: [
      'Four agent skills — zepa, zepa-web, zepa-packages and zepa-debug — verified against the released Zepa v2.14.0 binary.',
      'Rust stdio MCP server with 9 tools, including sandboxed zepa_run (untrusted mode, temp dir, timeout and output caps; filesystem and network denied).',
      'Docs-drift CI gate keeps the skills in sync with the language release.',
      'Published as zepa-mcp on npm and in the MCP Registry; Linux, Windows and macOS arm64 builds (unsigned).'
    ],
    detailedDescription: `Zepa Skills + MCP
Agent skills and an MCP server for the Zepa programming language: four skills (zepa, zepa-web, zepa-packages, zepa-debug) plus a Rust stdio MCP server with 9 tools.

The sandboxed zepa_run tool runs untrusted code in a temp directory with timeouts and caps, with filesystem and network access denied. Skills are verified against the released Zepa binary and kept in sync by a docs-drift CI gate.

Role: Creator, 2026–Present. Status: Active, v0.3.1 released.
Live: https://github.com/ZepaLang-Dev/zepa-skills/releases/tag/v0.3.1
Source: https://github.com/ZepaLang-Dev/zepa-skills`
  },
{
    title: 'WeCare',
    slug: 'wecare',
    image: '/projects/wecare.webp',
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
    image: '/projects/smartzay.webp',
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
    image: '/projects/mm-career-ai.webp',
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
    title: 'Zepa VS Code Ext',
    slug: 'zap-vs-code-ext',
    description: 'Official Visual Studio Code syntax highlighting and language extension for the Zepa programming language — Marketplace v0.3.1 live.',
    technologies: ['TypeScript', 'VS Code API', 'tmLanguage'],
    category: 'Developer tools',
    status: 'Published',
    role: 'Creator',
    period: '2023–Present',
    featured: true,
    detailedDescription: `Zepa VS Code Ext
Official Visual Studio Code syntax highlighting and language extension for the Zepa programming language.

Role: Creator, 2023–Present. Status: Published, Marketplace v0.3.1 live.`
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
    description: 'A lightweight JavaScript library for DOM manipulation, animation, reactive state and routing — repo v3.2.1 (onekitjs rename pending, not yet published), npm onekit-js v3.1.19, 557 tests passing.',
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

Role: Creator, 2022–Present. Status: repo v3.2.1 (onekitjs rename pending, not yet published), npm v3.1.19 (557 tests).
Live: https://www.npmjs.com/package/onekit-js
Source: https://github.com/hidecard/onekit-js`
  },
{
    title: 'CSS-Labs Playground',
    slug: 'css-labs',
    image: '/projects/css-labs.webp',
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
    description: 'Your own personal VPN — a Cloudflare Worker server you deploy yourself (VLESS/Trojan over WebSocket) plus a Burmese-first Flutter app for Android, Windows and macOS, free and open source for personal use (v0.1.12).',
    technologies: ['Flutter', 'Cloudflare Workers', 'VLESS', 'Trojan', 'sing-box'],
    category: 'Mobile',
    status: 'Active',
    role: 'Creator',
    period: '2027–Present',
    featured: true,
    liveDemo: 'https://github.com/hidecard/solo-vpn/releases/tag/v0.1.12',
    source: 'https://github.com/hidecard/solo-vpn',
    features: [
      'No account, no subscription service and nothing to buy: deploy the Worker to your own Cloudflare account and connect with your private subscription link.',
      'Subscription import in base64, Clash/Mihomo and sing-box formats; VLESS, VMess, Trojan, Shadowsocks, Hysteria2 and TUIC share links parsed.',
      'Burmese-first Flutter app (English included) with latency ping and favourites, plus a Chrome extension that uses the desktop local core.',
      'Honest limit: in active development for personal use — connection fixes are still landing release by release.'
    ],
    detailedDescription: `Solo VPN
Your own personal VPN: a small Cloudflare Worker server you deploy to your own Cloudflare account, plus a Flutter app for Android, Windows and macOS. The Worker serves VLESS and Trojan over WebSocket + TLS with a private subscription endpoint; traffic goes through your own Worker, nobody else's server.

Free and open source (GPL-3.0) for personal use — no account to create, no subscription to buy. Burmese-first UI with English included.

Role: Creator, 2027–Present. Status: Active, v0.1.12 tagged on GitHub, in active development.
Live: https://github.com/hidecard/solo-vpn/releases/tag/v0.1.12
Source: https://github.com/hidecard/solo-vpn`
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

/** All project detail pages use the unified dynamic [slug] template. */
export const dynamicProjectSlugs = projects.map((project) => project.slug);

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
