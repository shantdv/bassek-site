import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Bassek Enclosures — Polymer Concrete Underground Enclosures",
    template: "%s | Bassek Enclosures",
  },
  description:
    "Polymer concrete pull boxes, handholes, vaults, and meter boxes for fiber, telecom, electric utility, water metering, and traffic signal applications. Made in USA. BABA/Buy America compliant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Nav />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
