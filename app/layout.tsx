import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./folio.css";
import ChatWidget from "../components/ChatWidget";

// The three fonts from the design. next/font is built into Next.js, so no new library.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "B Mohammed Thariq — Full Stack Software Engineer",
  description:
    "Portfolio of B Mohammed Thariq, a Full Stack Software Engineer in Dubai. Ask the assistant about his work. It only answers from his documents.",
  // Link preview image (LinkedIn, WhatsApp, etc.). Without this, sites pick a random image from the page.
  metadataBase: new URL("https://thariq-rag-portfolio.vercel.app"),
  openGraph: {
    title: "B Mohammed Thariq — Full Stack Software Engineer",
    url: "https://thariq-rag-portfolio.vercel.app",
    images: [{ url: "/og-image.jpg", width: 420, height: 480, alt: "B Mohammed Thariq" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth scrolling is for taps within a page. This tells Next.js to jump instantly when changing pages.
      data-scroll-behavior="smooth"
      // A browser extension adds attributes to <html>; this stops the false hydration warning.
      suppressHydrationWarning
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        {/* The design's icon font (Material Symbols). It is a font file, not an npm package.
            It loads from Google's server. The two lint warnings below are accepted on purpose:
            display=block hides the icon names until the font is ready (swap would show the words
            "arrow_forward" for a moment), and a layout is the right place for a font used on every page. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/google-font-display, @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Skip link: invisible until a keyboard user presses Tab, then it jumps past the header */}
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-body-sm focus:font-medium focus:text-on-surface focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
