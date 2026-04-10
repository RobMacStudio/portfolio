import type { Metadata } from "next";
import { Space_Grotesk, Inter, Fira_Code } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { RootProviders } from "@/components/RootProviders";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYSTEM_OS_v2.0 // Portfolio",
  description: "Full-stack developer portfolio — React, Node, TypeScript",
};

export default function RootLayout({
  children,
  auth,
}: Readonly<{ children: React.ReactNode; auth: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${firaCode.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="bg-[#131315] text-[#e5e1e4] font-sans min-h-screen md:overflow-hidden">
        <RootProviders>
          <AppShell>{children}</AppShell>
          {/* @auth parallel route — renders the login modal when intercepted */}
          {auth}
        </RootProviders>
      </body>
    </html>
  );
}
