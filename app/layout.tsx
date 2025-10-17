import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Abstract AGW dApp",
  description: "Production-ready Abstract Global Wallet dApp built for 100M+ users",
  keywords: ["Abstract", "AGW", "Web3", "Blockchain", "ZK Stack"],
  authors: [{ name: "Abstract Foundation" }],
  openGraph: {
    title: "Abstract AGW dApp",
    description: "Production-ready Abstract Global Wallet dApp",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
