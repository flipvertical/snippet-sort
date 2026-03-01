import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Snippet Sort",
  description: "Drag and arrange text blocks into meaningful structures",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">{children}</body>
    </html>
  );
}
