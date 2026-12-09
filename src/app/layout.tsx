import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = site.url;
const siteTitle = "Ahmed Adel Goda — Full-Stack & ML Developer";
const siteDescription =
  "Computer Engineering graduate building full-stack apps, machine learning systems, and embedded/low-level software. Graduation project: Eshara, a bilingual sign language recognition platform.";

// Runs before first paint so a saved or system-dark theme never flashes light.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){console.warn("Theme preference unavailable",e)}})()`;

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s — Ahmed Adel Goda",
  },
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  keywords: [
    "Ahmed Adel Goda",
    "Full-Stack Developer",
    "Machine Learning Engineer",
    "Computer Engineering",
    "React",
    "Next.js",
    "Flutter",
    "Node.js",
    "Sign Language Recognition",
    "Eshara",
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description:
      "Full-stack, machine learning, and systems projects, including Eshara — a bilingual sign language recognition platform.",
    url: siteUrl,
    siteName: "Ahmed Adel Goda — Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: site.email,
  jobTitle: "Full-Stack & Machine Learning Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Arab Academy for Science, Technology and Maritime Transport",
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "Full-Stack Development",
    "Machine Learning",
    "Embedded Systems",
    "React",
    "Next.js",
    "Flutter",
    "Node.js",
    "Python",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
