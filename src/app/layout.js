import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/layout/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  alternates: { canonical: "/" },
  title: "Damilola Ayoola | Auditor & Software Engineer",
  description:
    "Damilola Ayoola is an auditor and software engineer in Lagos who builds tools that automate audit, document and financial-data work.",
  keywords: [
    "Damilola Ayoola",
    "Software Engineer",
    "Data Automation",
    "Python",
    "React",
    "Next.js",
    "Financial Data",
    "Quantitative Engineering",
  ],
  authors: [{ name: "Damilola Ayoola" }],
  creator: "Damilola Ayoola",
  openGraph: {
    title: "Damilola Ayoola | Auditor & Software Engineer",
    description:
      "Software, data, automation, and analytical systems built around real operational problems.",
    type: "website",
    locale: "en_NG",
    siteName: "Damilola Ayoola",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Damilola Ayoola | Auditor & Software Engineer",
    description:
      "Software, data, automation, and analytical systems built around real operational problems.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
