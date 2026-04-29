import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScholarLink — Academic Journal Search",
  description: "Discover millions of academic journals and research papers from top universities worldwide, powered by OpenAlex and AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col relative">{children}</body>
    </html>
  );
}
