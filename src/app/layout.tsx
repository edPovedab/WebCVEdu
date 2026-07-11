import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eduardo Poveda Benavides — AP Analyst & Process Automation Engineer",
  description:
    "Portfolio of Eduardo Poveda Benavides — Bilingual Accounts Payable Analyst with 5+ years of experience transitioning into Data & Process Automation Engineering. SAP, Python, SQL, and finance operations expert based in San José, Costa Rica.",
  keywords: [
    "Eduardo Poveda",
    "Accounts Payable Analyst",
    "Process Automation",
    "SAP FI",
    "Python Automation",
    "Data Analysis",
    "Costa Rica",
    "Finance Operations",
    "Roche",
    "Accenture",
  ],
  authors: [{ name: "Eduardo Poveda Benavides" }],
  creator: "Eduardo Poveda Benavides",
  openGraph: {
    title: "Eduardo Poveda Benavides — AP Analyst & Process Automation Engineer",
    description:
      "Bilingual AP Analyst with 5+ years of experience building automation solutions. Transitioning into data & process automation engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduardo Poveda Benavides — Portfolio",
    description:
      "AP Analyst & Process Automation Engineer | SAP · Python · Data Analysis",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <SonnerToaster position="bottom-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
