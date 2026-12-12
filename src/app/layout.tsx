import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: { default: "Kingsley Agbam | Full-Stack Engineer", template: "%s | Kingsley Agbam" },
  description: "Portfolio of Agbam Kingsley Emeka, a full-stack engineer building web interfaces, APIs, and the systems behind them.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navigation />
        <ScrollProgress />
        {children}
        <Footer />
      </body>
    </html>
  );
}
