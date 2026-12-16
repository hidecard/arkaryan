// Detail content migrated from the legacy static project pages
// (src/app/projects/<slug>) so every detail page uses the unified
// dynamic [slug] template. Content preserved from those pages.
import type { Project } from './projects';

export interface ProjectDetailExtra {
  overview?: string[];
  features?: string[];
  stats?: { label: string; value: string }[];
}

export const projectDetailExtras: Record<string, ProjectDetailExtra> = {
  "ybs-ai": {
    overview: ["A comprehensive bus route guide application for Yangon, Myanmar, featuring interactive maps, an AI-powered route assistant, and offline functionality.", "Yangon YBS Guide is a comprehensive bus route guide application designed specifically for Yangon, Myanmar's public transportation system. The application combines interactive mapping technology with AI-powered natural language processing to provide users with intuitive route planning and navigation assistance."],
    features: ["Interactive Maps — Leaflet-powered maps with OpenStreetMap tiles, GPS location services, and route visualization", "AI-Powered Assistant — Natural language queries in Myanmar (Burmese) and English with intelligent route finding", "Advanced Search & Navigation — Route search between any two bus stops with BFS algorithm and comprehensive filtering", "Responsive Design — Mobile-first design with modern UI using Tailwind CSS and yellow accent theme", "Offline Capabilities — IndexedDB storage using Dexie.js with local route data embedded in the application"],
    stats: [{"label": "Bus Routes", "value": "100+"}, {"label": "Bus Stops", "value": "1000+"}, {"label": "Languages", "value": "2"}, {"label": "Offline Features", "value": "100%"}, {"label": "AI Responses", "value": "Instant"}],
  },
  "mm-match": {
    overview: ["A complete Telegram dating bot with swipe functionality, built with Vercel and Turso for scalable performance supporting up to 100,000 users.", "🤖 Bot Information: MM Match (@mmcupid_bot) - Tinder-style dating bot with comprehensive features including step-by-step registration, gender-based matching, real-time notifications, and scalable architecture designed for high-volume usage."],
    features: ["Step-by-step Registration — Comprehensive user onboarding with 7-step registration process collecting all essential profile information", "Discovery System — Tinder-style swipe interface with intuitive \"Next\" and \"Like\" buttons for profile browsing", "Gender-based Matching — Smart matching system where Male users see Female profiles and Female users see Male profiles", "Match Notification — Instant notification system when two users mutually like each other with username revelation", "Profile Editing — Complete profile management system allowing users to update any information anytime", "Smart UI & Commands — Intelligent button-based interactions with pinned commands for seamless user experience", "Scalable Architecture — Optimized for 100,000+ users with serverless architecture and edge database deployment", "Zero Storage Cost — Efficient system using Telegram photo_id instead of storing images, reducing infrastructure costs"],
    stats: [{"label": "User Capacity", "value": "100K+"}, {"label": "Bot Commands", "value": "5"}, {"label": "Registration Steps", "value": "7"}, {"label": "Database", "value": "Turso"}, {"label": "Platform", "value": "Telegram"}, {"label": "Deployment", "value": "Vercel"}],
  },
  "mm-career-ai": {
    overview: ["A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.", "Career exploration can be difficult when people have skills and interests but lack a clear way to compare possible roles, identify skill gaps, or decide what to learn next. The project focuses on making that guidance accessible in Burmese."],
    stats: [{"label": "AI Features", "value": "14+"}, {"label": "Career Paths", "value": "50+"}, {"label": "Learning Resources", "value": "1000+"}, {"label": "Interview Questions", "value": "500+"}, {"label": "Job Listings", "value": "100+"}, {"label": "User Languages", "value": "2"}],
  },
  "onekit": {
    features: ["DOM Manipulation — jQuery-like API for element selection and manipulation with modern JavaScript performance", "Animations — Smooth CSS animations and transitions with built-in effects and custom animation support", "Reactive State — Automatic UI updates with reactive data binding and state management system", "Router — Client-side routing with history API support and dynamic route handling", "HTTP Client — Complete AJAX requests, WebSocket support, and file upload capabilities", "Gestures — Touch and gesture support for mobile devices with swipe, tap, and pinch events", "Components — Reusable component system with lifecycle hooks and template rendering", "Themes — Built-in theming system with dark mode support and CSS custom properties", "Accessibility — Screen reader support and focus management for inclusive web applications", "Storage — Local and session storage utilities with serialization and expiration support"],
    stats: [{"label": "Core Features", "value": "10+"}, {"label": "API Methods", "value": "100+"}, {"label": "File Size", "value": "25KB"}, {"label": "Browser Support", "value": "Modern"}, {"label": "Dependencies", "value": "0"}, {"label": "License", "value": "MIT"}],
  },
  "css-labs": {
    overview: ["CSS-Labs is a web-based tool designed to help developers learn and experiment with CSS layouts (Flexbox and Grid).", "It provides a live preview of layout changes, a settings panel to adjust properties, and options to export code to platforms like CodePen, JSFiddle, or as a ZIP file. The application uses React for the UI, Bootstrap for basic styling, and custom CSS for enhanced visuals."],
    features: ["Interactive Layout Preview — Visualize Flexbox or Grid layouts with real-time updates and instant visual feedback", "Configurable Properties — Comprehensive settings panel for adjusting display, gaps, alignment, and styling properties", "Code Generation — Automatically generates HTML, CSS, and Tailwind CSS code based on configured layouts", "Export Options — Multiple export formats including CodePen, JSFiddle, and downloadable ZIP files", "Undo/Redo System — Complete history tracking with up to 50 states for easy experimentation", "Responsive Preview — Simulate different viewport sizes for testing responsive design behavior", "Accessibility Features — Built-in accessibility support with ARIA attributes and keyboard navigation", "Presets System — Predefined layouts for quick experimentation and learning"],
    stats: [{"label": "Layout Types", "value": "Flex/Grid"}, {"label": "Components", "value": "8+"}, {"label": "Export Options", "value": "Multiple"}, {"label": "History States", "value": "50"}, {"label": "Viewports", "value": "4"}, {"label": "Presets", "value": "Built-in"}],
  },
  "solo-vpn": {
    overview: ["Java Native VPN application focusing on secure network protocols, data encryption, and high-performance connectivity.", "Advanced VPN solution built with native Java for Android, featuring military-grade encryption, multiple security protocols, and optimized performance for secure and private internet browsing. Comprehensive security features with global server network and real-time connection monitoring."],
    features: ["Advanced Security Protocols — Military-grade encryption with multiple security layers and protocols for maximum privacy protection", "High-Performance Connectivity — Optimized network protocols for fast, stable connections with minimal speed loss", "Data Encryption & Privacy — Comprehensive data protection with end-to-end encryption and privacy-focused features", "Cross-Platform Support — Native Java Android application with optimized performance for mobile devices", "Global Server Network — Extensive server infrastructure across multiple countries for optimal routing", "Connection Monitoring — Real-time connection monitoring with detailed statistics and performance metrics"],
    stats: [{"label": "Server Locations", "value": "50+"}, {"label": "Security Protocols", "value": "5+"}, {"label": "Encryption Level", "value": "256-bit"}, {"label": "Connection Speed", "value": "1Gbps+"}, {"label": "Platform Support", "value": "Android"}, {"label": "Uptime", "value": "99.9%"}],
  },
  "kg-english": {
    overview: ["Interactive educational mobile application designed to enhance English language learning for young students through gamified experiences.", "Comprehensive English learning platform with interactive modules, audio-visual content, and progress tracking designed specifically for young learners. Features gamified experiences, multi-user support, and offline capabilities for effective language acquisition."],
    features: ["Interactive Learning Modules — Comprehensive English learning modules with gamified experiences and interactive exercises", "Gamified Learning Experience — Engaging games and challenges that make learning English fun and effective", "Audio-Visual Learning — Rich multimedia content including audio pronunciations and visual learning aids", "Progress Tracking & Rewards — Comprehensive progress monitoring with achievement system and parental controls", "Multi-User Support — Support for multiple learners with personalized profiles and learning paths", "Mobile-First Design — Optimized for mobile devices with touch-friendly interface and offline capabilities"],
    stats: [{"label": "Learning Modules", "value": "50+"}, {"label": "Interactive Games", "value": "30+"}, {"label": "Audio Lessons", "value": "100+"}, {"label": "Achievement Badges", "value": "25+"}, {"label": "User Levels", "value": "3"}, {"label": "Languages", "value": "2"}],
  },
  "security-labs": {
    overview: ["Security Labs is a web-based interactive learning platform designed to teach practical cybersecurity concepts through hands-on labs and curated resources.", "It offers an immersive environment where users can experiment with real-world security vulnerabilities and understand attack and defense techniques. The platform features interactive labs, a comprehensive cybersecurity roadmap, and an attractive certification system with QR verification."],
    features: ["SQL Injection Lab — Interactive lab demonstrating various SQL Injection techniques and mitigation strategies with real-time attack simulation", "CORS Misconfiguration Lab — Comprehensive exploration of Cross-Origin Resource Sharing vulnerabilities and attack scenarios", "Cybersecurity Roadmap — Comprehensive step-by-step learning path from foundational to advanced cybersecurity topics", "Certification System — Attractive and functional certification system with QR verification and shareable credentials", "Additional Security Labs — Extensive suite of interactive labs covering diverse cybersecurity topics and attack vectors"],
    stats: [{"label": "Interactive Labs", "value": "10+"}, {"label": "Learning Levels", "value": "3"}, {"label": "Certifications", "value": "3 Levels"}, {"label": "Security Topics", "value": "15+"}, {"label": "Hands-on Practice", "value": "100%"}, {"label": "Career Benefits", "value": "Huge"}],
  },
};

/** Older projects not in the main Selected Work list; detail pages only. */
export const archiveProjects: Project[] = [
  {
    title: "DWMBlurGlass", slug: "dwmblurglass",
    description: "DWMBlurGlass is a free and open-source application that enables customizable blur effects for Windows title bars and borders, bringing back the classic Aero glass effect with modern enhancements.",
    technologies: ["Windows", "DWM", "Blur"], category: "Desktop / UI",
    status: 'Archive', role: 'Creator', period: 'Archive', featured: false,
    liveDemo: "https://liquid-glass-ui-for-window.vercel.app/",
    features: ["Custom Blur Effects — Apply customizable blur effects to window title bars and borders with adjustable intensity", "Windows 10/11 Support — Full compatibility with both Windows 10 and Windows 11 operating systems", "Aero Reflection — Enable classic Windows 7-style Aero reflection effects with modern enhancements", "Color Customization — Comprehensive color customization for light and dark modes with blend color control", "Multi-Language Support — Supports 15+ languages including English, Chinese, Japanese, Korean, and European languages", "Symbol File Management — Automatic symbol file downloading and management from Microsoft servers"],
    detailedDescription: "DWMBlurGlass\nDWMBlurGlass is a free and open-source application that enables customizable blur effects for Windows title bars and borders, bringing back the classic Aero glass effect with modern enhancements.\n\nThis powerful utility restores the beloved Windows 7 Aero glass aesthetics while adding modern customization options, multi-language support, and automatic symbol file management for seamless integration with Windows 10 and 11.",
  },
  {
    title: "Secure Exam System", slug: "exam-system",
    description: "A robust and secure online examination platform with real-time question management and content protection.",
    technologies: ["Web", "Security"], category: "Education",
    status: 'Archive', role: 'Creator', period: 'Archive', featured: false,
    liveDemo: "https://yha-center.github.io/exam/",
    features: ["Question Display — Fetches and displays questions from a Google Sheet based on Exam ID with real-time data retrieval", "PDF Rendering — Renders all pages of PDF files using pdf.js with comprehensive page navigation and zoom controls", "Resource Download — Provides secure download links for resource files with validation and access control", "Security Features — Comprehensive security measures including disabled right-click, text selection, and print/screenshot protection", "Navigation System — Intuitive navigation between questions with Previous/Next buttons and progress tracking", "Google Sheets Integration — Seamless integration with Google Sheets for data management and real-time updates"],
    detailedDescription: "Secure Exam System\nA robust and secure online examination platform with real-time question management and content protection.\n\nThe Secure Exam System is a specialized educational platform designed to deliver online examinations with high security and reliability. It integrates Google Sheets as a dynamic backend for question management and utilizes pdf.js for high-quality document rendering.",
  },
  {
    title: "PhotoBooth", slug: "photobooth",
    description: "A fun, interactive web-based PhotoBooth application that lets you capture memorable moments with cute frames, effects, and customizable layouts.",
    technologies: ["Web", "Camera"], category: "Web App",
    status: 'Archive', role: 'Creator', period: 'Archive', featured: false,
    liveDemo: "https://photobooth-alpha-five.vercel.app/",
    features: ["Core Photo Capture — Advanced camera system with 4-photo sequence capture and customizable countdown timer", "Photo Effects — Professional photo filters including Sepia, Black & White, Blur, and clean capture options", "Cute Frames (20+ Styles) — Decorate photos with adorable frame designs including stars, hearts, flowers, and custom options", "Layout Options — Multiple layout styles including Vertical Strip, 2x2 Grid, and Polaroid Stack arrangements", "Background Customization — Polaroid layout backgrounds with solid colors, preset images, and custom upload options", "Watermark & Branding — Custom text watermarks, auto date/time stamps, and fixed URL watermark options", "Sharing & Export — Instant PNG download, native Web Share API, and fallback sharing options", "User Experience — Responsive design, animated landing page, accessibility features, and analytics integration"],
    detailedDescription: "PhotoBooth\nA fun, interactive web-based PhotoBooth application that lets you capture memorable moments with cute frames, effects, and customizable layouts.\n\nPerfect for creating instant photo strips to share with friends! Features 4-photo sequences, 20+ frame styles, photo effects, multiple layouts, and comprehensive sharing options with modern WebRTC camera integration.",
  },
  {
    title: "Programming Keyboard Trainer", slug: "programming-keyboard-trainer",
    description: "A Flutter Windows Desktop Application that helps beginners practice typing and learn HTML, CSS, and JavaScript syntax.",
    technologies: ["Web", "Typing"], category: "Education",
    status: 'Archive', role: 'Creator', period: 'Archive', featured: false,
    features: ["HomePage Interface — Beautiful landing page with language selection and modern UI design", "PracticePage Features — Comprehensive typing practice with syntax highlighting and real-time metrics", "Real-time Performance Tracking — Advanced metrics system for monitoring typing performance and progress", "Multi-Platform Support — Cross-platform compatibility with Flutter for Windows Desktop, Web, and Android", "Theme System — Complete dark/light theme support with smooth transitions", "Code Snippets Library — Comprehensive collection of HTML, CSS, and JavaScript code examples"],
    detailedDescription: "Programming Keyboard Trainer\nA Flutter Windows Desktop Application that helps beginners practice typing and learn HTML, CSS, and JavaScript syntax.\n\nThis educational tool features syntax highlighting, real-time metrics, and a modern Material Design interface. Perfect for beginners learning programming syntax through interactive typing practice with comprehensive code examples.",
  },
  {
    title: "YHA AI", slug: "yha-ai",
    description: "YHA - AI is a sleek, modern, and responsive AI-powered chat application designed to empower users to explore AI, coding, and computer science concepts.",
    technologies: ["AI", "Web"], category: "AI / Product",
    status: 'Archive', role: 'Creator', period: 'Archive', featured: false,
    liveDemo: "https://yha-ai.vercel.app/",
    features: ["Dynamic Chat Interface — Engage with an AI model to ask questions, debug code, or dive into AI concepts with a smooth, conversational flow", "Chat History Management — Save, search, edit, or clear conversations, stored locally in the browser for quick access", "Dark Mode Toggle — Switch between light and dark themes with a visually appealing transition for enhanced readability", "Code Syntax Highlighting — Display code snippets with vibrant, language-specific highlighting using Prism.js", "Responsive Design — Optimized for all devices with a fluid layout, powered by Bootstrap 5", "Copy Functionality — Easily copy message text or code blocks with a single click", "Collapsible Sidebar — A stylish sidebar for chat history and settings, with smooth animations and mobile-friendly toggling", "AI Integration — Connects to the Gemini 1.5 Flash API for intelligent, real-time responses"],
    detailedDescription: "YHA AI\nYHA - AI is a sleek, modern, and responsive AI-powered chat application designed to empower users to explore AI, coding, and computer science concepts.\n\nWith a clean and intuitive UI, it offers a seamless experience for learning, debugging, and interacting with AI. Built with a robust tech stack, it combines performance with aesthetic appeal, supporting both desktop and mobile users.",
  },
];

export const archiveDetailExtras: Record<string, ProjectDetailExtra> = {
  "dwmblurglass": { stats: [{"label": "Windows Versions", "value": "10/11"}, {"label": "Languages", "value": "15+"}, {"label": "Blur Effects", "value": "Custom"}, {"label": "Color Modes", "value": "Light/Dark"}, {"label": "Symbol Management", "value": "Auto"}, {"label": "License", "value": "Free"}] },
  "exam-system": { stats: [{"label": "Data Source", "value": "Google Sheets"}, {"label": "PDF Engine", "value": "pdf.js"}, {"label": "Security Level", "value": "High"}, {"label": "File Hosting", "value": "GitHub"}, {"label": "Navigation", "value": "Multi-Question"}, {"label": "Protection", "value": "Content Lock"}] },
  "photobooth": { stats: [{"label": "Photo Effects", "value": "4+"}, {"label": "Frame Styles", "value": "20+"}, {"label": "Layout Options", "value": "3"}, {"label": "Camera Modes", "value": "2"}, {"label": "Export Formats", "value": "PNG"}, {"label": "Device Support", "value": "All"}] },
  "programming-keyboard-trainer": { stats: [{"label": "Programming Languages", "value": "3"}, {"label": "Platform Support", "value": "Multi"}, {"label": "Code Snippets", "value": "20+"}, {"label": "Real-time Metrics", "value": "5"}, {"label": "Theme Options", "value": "2"}, {"label": "Practice Modes", "value": "Progressive"}] },
  "yha-ai": { stats: [{"label": "AI Model", "value": "Gemini 1.5"}, {"label": "Themes", "value": "Light/Dark"}, {"label": "Code Languages", "value": "Multiple"}, {"label": "Storage", "value": "Local"}, {"label": "Responsive", "value": "All Devices"}, {"label": "Framework", "value": "Bootstrap 5"}] },
};
