import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const hostGrotesk = localFont({
  src: "./fonts/host-grotesk-latin.woff2",
  weight: "300 800",
  variable: "--font-host",
  display: "swap",
});

const title = "Kirsh Talreja";
const description =
  "I train AI models, then build the apps that put them in people's hands. Final-year Computer Science student in Karachi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kirshtalreja.dev"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hostGrotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
