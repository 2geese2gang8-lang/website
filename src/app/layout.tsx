import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mike The Editor | Cinematic Video Editor",
  description:
    "High-end cinematic video editing, color grading, and motion design by Mike The Editor. Transforming raw footage into premium visual stories for brands, creators, and artists."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}

