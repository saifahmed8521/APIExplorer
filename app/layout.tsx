import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Explorer",
  description: "Discover and explore free public APIs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}