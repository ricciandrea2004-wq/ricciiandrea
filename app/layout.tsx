import type { Metadata, Viewport } from "next";
import { themeScript } from "@/components/ThemeSwitch";
import "./tokens.css";
import "./globals.css";
import "./career.css";

const description =
  "Competia: orientamento pratico per iniziare la carriera, capire i soldi e leggere l’economia. Guide chiare di Andrea Ricci.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.competia.work"),
  title: { default: "Competia · Inizia la tua carriera", template: "%s · Competia" },
  description,
  applicationName: "Competia",
  openGraph: { type: "website", locale: "it_IT", siteName: "Competia", description },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
