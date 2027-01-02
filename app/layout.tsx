import type { Metadata } from "next";
import "./globals.css";
import "./chapters.css";

export const metadata: Metadata = {
  icons: {
    icon: "/visa-ucr.png?brand=visa-ucr",
    apple: "/visa-ucr.png?brand=visa-ucr",
  },
  title: "First Steps at UCR | VISA UCR",
  description:
    "Meet the Vietnamese International Student Association at UC Riverside. Explore student support, cultural events, and membership.",
  alternates: {
    canonical: "https://visaucr.com/",
    languages: {
      en: "https://visaucr.com/",
      vi: "https://visaucr.com/vi",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
