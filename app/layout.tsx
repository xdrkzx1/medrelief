import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "MedRelief Diagnostic – Accurate Diagnostics in Bihar Sharif & Madhubani",
    template: "%s | MedRelief Diagnostic",
  },
  description: "MedRelief Diagnostic provides accurate, affordable lab tests and health packages in Bihar Sharif and Madhubani. Book home sample collection or visit our lab. Download reports online.",
  keywords: ["diagnostic lab bihar sharif", "diagnostic lab madhubani", "blood test bihar sharif", "home sample collection", "lab test near me", "MedRelief", "thyroid test bihar sharif"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "MedRelief Diagnostic",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
