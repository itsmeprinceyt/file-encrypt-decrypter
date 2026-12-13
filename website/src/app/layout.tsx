import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import Loader from "../(components)/Loader";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://file-encrypt-decrypter.vercel.app/"),
  title: "File Encrypter / Decrypter by ItsMe Prince",
  description:
    "A powerful offline tool to securely encrypt and decrypt any file using AES-256-GCM encryption. No data leaves your machine.",
  applicationName: "File Encrypter / Decrypter",
  authors: [{ name: "ItsMe Prince", url: "https://www.itsmeprince.com" }],
  creator: "ItsMe Prince",
  publisher: "ItsMe Prince",
  keywords: [
    "AES-256",
    "file encryption",
    "file decryption",
    "GCM",
    "offline security tool",
    "secure file transfer",
    "privacy",
    "encryption app",
  ],
  icons: {
    icon: ["/logo.svg", "/logo-png.png"],
  },
  openGraph: {
    title: "File Encrypter / Decrypter by ItsMe Prince",
    description:
      "A powerful offline tool to securely encrypt and decrypt any file using AES-256-GCM encryption. No data leaves your machine.",
    url: "https://file-encrypt-decrypter.vercel.app/",
    siteName: "File Encrypter / Decrypter",
    images: ["/og-image.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "File Encrypter / Decrypter by ItsMe Prince",
    description:
      "A powerful offline tool to securely encrypt and decrypt any file using AES-256-GCM encryption. No data leaves your machine.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased select-none`}>
        <Suspense fallback={<Loader />}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
