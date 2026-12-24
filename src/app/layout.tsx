import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import StructuredData from "@/components/structured-data";
import { metadata } from "./metadata";

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Fonts loaded at runtime, not build time: next/font/google fetches
            Google Fonts during `next build` and the Hostinger build fails
            parsing that response. CSS variables are defined in globals.css. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-F67B1SFD7W"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-F67B1SFD7W');
            `,
          }}
        />
        
        {/* Structured Data for SEO */}
        <StructuredData
          type="Person"
          data={{
            name: "Arkar Yan",
            url: "https://arkaryan.net/",
            jobTitle: "Full-Stack & AI Product Engineer",
            description: "I'm Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical web and mobile products, developer tools and AI-powered features. My work is shaped by teaching: I break problems down until the solution is clear, then build it to last.",
            email: "info@arkaryan.net",
            image: "https://arkaryan.net/profile.jpg",
            worksFor: {
              "@type": "Organization",
              name: "k Square",
              description: "Software development and cybersecurity company",
              url: "https://ksquare.com",
            },
             knowsAbout: [
               "Software Development",
               "Web Development",
               "Mobile Development",
               "Cybersecurity",
               "Project Management",
               "Software Architecture",
               "MERN Stack",
               "Laravel",
               "Flutter",
               "Next.js",
               "React.js",
               "Node.js",
               "TypeScript",
               "Tailwind CSS",
               "Zepa Lang",
               "CortexEnv",
               "YBS AI - Intelligent Bus Route Guide",
               "WeCare",
               "SmartZay",
               "MM Match - Telegram Dating Bot",
               "Solo VPN",
               "KG English",
               "OneKit JavaScript Library",
               "MM Career AI",
               "Security Labs",
               "CSS-Labs",
               "Zepa VS Code Extension",
               "Code Notes Manager",
             ],
            sameAs: [
              "https://twitter.com/hidecard1",
              "https://www.linkedin.com/in/arkar-yan-6128a0291",
              "https://github.com/hidecard",
              "https://facebook.com/hidecard1",
            ],
          }}
        />
        <StructuredData
          type="WebSite"
          data={{
            name: "Arkar Yan - Portfolio",
            url: "https://arkaryan.net/",
            description: "Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical web and mobile products, developer tools and AI-powered features.",
            author: {
              "@type": "Person",
              name: "Arkar Yan",
            },
            publisher: {
              "@type": "Organization",
              name: "Arkar Yan Portfolio",
            },
            inLanguage: "en-US",
            isPartOf: {
              "@type": "WebSite",
              name: "Arkar Yan Portfolio",
              url: "https://arkaryan.net/",
            },
          }}
        />
        <StructuredData
          type="Organization"
          data={{
            name: "k Square",
            url: "https://ksquare.com",
            description: "Software development and cybersecurity company founded by Arkar Yan",
            founder: {
              "@type": "Person",
              name: "Arkar Yan",
            },
            sameAs: [
              "https://twitter.com/hidecard1",
              "https://linkedin.com/in/arkaryan",
              "https://github.com/hidecard",
            ],
          }}
        />
      </head>
      <body
        className="font-body antialiased bg-background text-foreground overflow-x-clip"
      >
        {/* No forcedTheme: sections control their own light/dark background
            (navy hero/about, light middle, navy footer); the dark default
            only sets the shadcn token set + body navy behind them. The
            static `dark` class on <html> matches defaultTheme, so there is
            no first-paint flash. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
