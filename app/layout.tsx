import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vennn Studio — AI Social Media Studio",
  description: "Create. Analyze. Elevate. Your AI-powered social media studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}