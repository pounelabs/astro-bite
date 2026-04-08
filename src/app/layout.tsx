import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ASTRO-BITE | The Galaxy's Tastiest News in 5 Mins",
  description:
    "Your daily dose of curated, flavor-tested, bite-sized food news from across the galaxy. Join the tastiest newsletter in the universe.",
  openGraph: {
    title: "ASTRO-BITE | The Galaxy's Tastiest News in 5 Mins",
    description:
      "Your daily dose of curated, flavor-tested, bite-sized food news. Join the tastiest newsletter in the universe.",
    type: "website",
    locale: "en_US",
    siteName: "ASTRO-BITE",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASTRO-BITE | The Galaxy's Tastiest News in 5 Mins",
    description:
      "Your daily dose of curated, flavor-tested, bite-sized food news. Join the tastiest newsletter in the universe.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}
    >
      <body className="font-body bg-primary text-ink">{children}</body>
    </html>
  );
}
