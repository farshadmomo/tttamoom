import { Bricolage_Grotesque, Schibsted_Grotesk, Lalezar } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["arabic"],
  weight: "400",
});

export const metadata = {
  title: "tttamoom — Framed Minifig Art | تموم!",
  description:
    "White shadowbox frames with a lego minifig at the heart of your favorite story. F1, Star Wars, Harry Potter, anime, artists, or fully custom. Ships in 7 working days.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${schibsted.variable} ${lalezar.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
