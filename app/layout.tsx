import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Johanna Li | Mathematics & Business Educator",
  description: "Portfolio of Johanna (Huizhong) Li, an emerging secondary Mathematics and Business teacher in Darwin.",
  openGraph: {
    title: "Johanna (Huizhong) Li",
    description: "Mathematics & Business Educator in Darwin, Australia",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Johanna Li — Mathematics & Business Educator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Johanna (Huizhong) Li",
    description: "Mathematics & Business Educator in Darwin, Australia",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
