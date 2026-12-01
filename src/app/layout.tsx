import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kancharla Lakshmi Vyshnavi | Terminal Portfolio",
  description:
    "Portfolio of Kancharla Lakshmi Vyshnavi, B.Tech CSE (Artificial Intelligence) student at Narayana Engineering College. Projects in NLP evaluation, machine learning, and data analytics.",
  keywords: [
    "Kancharla Lakshmi Vyshnavi",
    "Data Analyst",
    "B.Tech AI",
    "Machine Learning",
    "HinglishEval",
    "Smart Energy Forecasting",
    "ShopSurvival",
    "Python",
    "SQL",
  ],
  authors: [{ name: "Kancharla Lakshmi Vyshnavi" }],
  creator: "Kancharla Lakshmi Vyshnavi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-terminal-bg text-terminal-text font-mono selection:bg-terminal-accent selection:text-terminal-bg">
        {children}
      </body>
    </html>
  );
}
