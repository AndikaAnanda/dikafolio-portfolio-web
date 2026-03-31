import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:       "dika.folio — Full-Stack Developer",
  description: "Portfolio of a Full-Stack Developer with 2+ years of experience building scalable, performant, and visually stunning digital products.",
  keywords:    ["Next.js", "React", "TypeScript", "Full-Stack", "Developer", "Portfolio"],
  authors:     [{ name: "dikafolio" }],
  openGraph: {
    title:       "dika.folio — Full-Stack Developer",
    description: "Crafting Digital Experiences",
    type:        "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=DM+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="antialiased bg-[#080810] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
