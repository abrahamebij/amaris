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
