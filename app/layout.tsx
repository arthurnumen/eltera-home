import type { Metadata } from "next";
import { LangProvider } from "./components/i18n";
import { Footer, Header } from "./components/Chrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eltera | AI that runs your business operations",
  description:
    "BOA Spark by aZaaS, delivered and supported in Indonesia by Eltera. ionTone AI runs your operations. Live in weeks, with no large upfront investment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <LangProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
