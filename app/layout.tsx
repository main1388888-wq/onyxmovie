import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONYX MOVIE",
  description: "A cinematic space for movies and watch parties."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
