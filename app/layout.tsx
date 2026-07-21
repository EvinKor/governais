import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GovernIQ — AI Governance Platform",
  description:
    "Enterprise AI governance, security scanning, cost management, and compliance in one unified platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable}`}
    >
      <body
        style={{
          display: 'flex',
          minHeight: '100vh',
          margin: 0,
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            marginLeft: 'var(--giq-sidebar-width)',
            minHeight: '100vh',
            overflow: 'auto',
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
