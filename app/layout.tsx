import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pranay Lohar — AI Systems Engineer",
  description:
    "SDE building LLM pipelines, RAG systems, and agentic architectures that ship to production.",
  openGraph: {
    title: "Pranay Lohar — AI Systems Engineer",
    description:
      "SDE building LLM pipelines, RAG systems, and agentic architectures that ship to production.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jetbrains.variable}>
      <body className="min-h-screen bg-[#0a0a0a] text-[#e8e8e8] font-mono">
        {children}
      </body>
    </html>
  );
}
