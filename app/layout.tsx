import type { Metadata } from "next";
import { Outfit, JetBrains_Mono, Fraunces } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400","500","700"] });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", weight: ["300","400"] });

export const metadata: Metadata = {
  title: "Dhruv Saini — Full Stack Engineer",
  description: "Full Stack Engineer specializing in OTT platforms, AI pipelines, and scalable backend systems. React Native · Node.js · TypeScript · AWS.",
  keywords: ["Full Stack Engineer","React Native","Node.js","OTT","TypeScript","AWS","AI","Dhruv Saini"],
  authors: [{ name: "Dhruv Saini", url: "https://github.com/dhruv871saini" }],
  openGraph: {
    title: "Dhruv Saini — Full Stack Engineer",
    description: "Building high-performance media platforms, AI tools, and scalable systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${mono.variable} ${fraunces.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
