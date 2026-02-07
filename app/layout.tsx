import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pavel Tribusnoi | Senior Full Stack Developer",
  description:
    "Senior Full Stack Developer specializing in Next.js, React, TypeScript, and Supabase. Building modern, scalable applications with a focus on performance and clean architecture.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "Frontend",
    "Backend",
    "Node.js",
    "Supabase",
  ],
  authors: [{ name: "Pavel Tribusnoi" }],
  openGraph: {
    title: "Pavel Tribusnoi | Senior Full Stack Developer",
    description:
      "Building modern, scalable full-stack applications with Next.js, React, TypeScript, and Supabase.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans">{children}</body>
    </html>
  );
}
