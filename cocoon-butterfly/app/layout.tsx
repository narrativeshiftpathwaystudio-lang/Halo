import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cocoon to Butterfly — The 9 Stages of Transformation",
  description:
    "A self-guided emotional and personal growth journey through nine stages of inner transformation. Recognize, accept, feel, breathe, speak, honor, give thanks, release, and rebirth.",
  keywords: [
    "transformation",
    "personal growth",
    "self-guided journey",
    "emotional healing",
    "inner work",
    "journaling",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F3A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — loaded at runtime (no build-time network required) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-navy min-h-screen">
        {children}
      </body>
    </html>
  );
}
