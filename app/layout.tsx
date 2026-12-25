import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { AuthProvider } from "@/components/auth/auth-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { OnboardingGate } from "@/components/measurements/onboarding-gate";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amaris",
  description: "See it on you, and know it fits before you pay.",
  icons: { icon: "/logo/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <meta property="og:title" content="Amaris" />
        <meta property="og:description" content="See it on you, and know it fits before you pay." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://amarisstore.vercel.app/" />
        <meta property="og:image" content="https://i.ibb.co/whQYH9TG/opengraph-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://i.ibb.co/whQYH9TG/opengraph-image.png" />
      </head>
      <body>
        <QueryProvider>
          <AuthProvider>
            <OnboardingGate>
              <Header />
              <main className="wrapper">{children}</main>
              <Footer />
              <CookieNotice />
            </OnboardingGate>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
