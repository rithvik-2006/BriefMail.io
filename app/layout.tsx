
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BriefMail",
    template: "%s | BriefMail",
  },
  icons: {
    icon: "/logo.svg",
  },
  description:
    "Privacy-first AI inbox copilot that summarizes, prioritizes, and organizes your Gmail using local AI.",
  keywords: [
    "AI Email Summarizer",
    "Gmail AI Assistant",
    "Inbox Management",
    "Productivity Tool",
    "Local LLM",
    "Email Triage",
  ],
  authors: [{ name: "Rithvik" }],
  creator: "Rithvik",
  metadataBase: new URL("http://localhost:3001"),
  openGraph: {
    title: "BriefMail",
    description:
      "AI-powered privacy-first inbox copilot for Gmail summarization and prioritization.",
    siteName: "BriefMail",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen bg-black text-white font-sans">
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-zinc-800 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
              
              <h1 className="text-xl font-bold tracking-tight">
                BriefMail
              </h1>
              </Link>
              <p className="text-sm text-zinc-400 hidden sm:block">
                Your AI Inbox Copilot
              </p>
            </div>
          </header>

          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}