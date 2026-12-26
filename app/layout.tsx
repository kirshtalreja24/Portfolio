import type { Metadata } from "next";
import {
  Abril_Fatface,
  Alfa_Slab_One,
  Anton,
  Bowlby_One,
  Permanent_Marker,
  Rubik_Mono_One,
  Special_Elite,
  UnifrakturCook,
} from "next/font/google";
import "./globals.css";

const elite = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--font-elite" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker" });
const slab = Alfa_Slab_One({ weight: "400", subsets: ["latin"], variable: "--font-slab" });
const abril = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril" });
const bowlby = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-bowlby" });
const mono = Rubik_Mono_One({ weight: "400", subsets: ["latin"], variable: "--font-mono-one" });
const blackletter = UnifrakturCook({ weight: "700", subsets: ["latin"], variable: "--font-blackletter" });

const fonts = [elite, anton, marker, slab, abril, bowlby, mono, blackletter].map((f) => f.variable).join(" ");

const title = "Kirsh Talreja";
const description =
  "AI and full-stack engineer in Karachi. I train the model, then build the app you hold in your hand.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kirshtalreja.dev"),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
