import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Arkar Yan | Full-Stack & AI Product Engineer in Yangon, Myanmar",
    template: "%s | Arkar Yan",
  },
  description: "I'm Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical web and mobile products, developer tools and AI-powered features. My work is shaped by teaching: I break problems down until the solution is clear, then build it to last.",
  keywords: [
    'Arkar Yan portfolio', 'Myanmar AI developer', 'Burmese language AI',"Arkar Yan", "Full-Stack & AI Product Engineer", "Product Engineer", "Software Engineer", "Yangon Myanmar", "Zepa", "CortexEnv", "YBS AI", "WeCare", "SmartZay", "MM Match", "MM Career AI", "Security Labs", "CSS-Labs", "OneKit", "Solo VPN", "KG English", "Zepa VS Code Ext", "Code Notes Manager", "AtuThin", "Database Engineering Studio", "Mm Cut", "Mm Speech", "Mm AI Train Engine", "Mm NayNan", "Mm Freefall", "ShotVerdict", "Flutter UI Peek", "Zepa Skills", "Zepa MCP", "TypeScript", "Rust", "Flutter", "Laravel", "Next.js", "React.js", "Gemini AI", "k Square", "Myanmar Cyber Ghost", "Power Agriculture Myanmar", "YHA Computer"],
  authors: [{ name: "Arkar Yan" }],
  creator: "Arkar Yan",
  publisher: "Arkar Yan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://arkaryan.net/"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arkar Yan | Full-Stack & AI Product Engineer in Yangon, Myanmar",
    description: "Arkar Yan is a product engineer based in Yangon, Myanmar. I build practical web and mobile products, developer tools and AI-powered features.",
    type: "website",
    url: "https://arkaryan.net/",
    siteName: "Arkar Yan - Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/profile.jpg",
        width: 1280,
        height: 800,
        alt: "Arkar Yan | Full-Stack & AI Product Engineer in Yangon, Myanmar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arkar Yan | Full-Stack & AI Product Engineer in Yangon, Myanmar",
    description: "Arkar Yan is a product engineer based in Yangon, Myanmar. I build practical web and mobile products, developer tools and AI-powered features.",
    images: ["/profile.jpg"],
    creator: "@hidecard1",
    site: "@hidecard1",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};