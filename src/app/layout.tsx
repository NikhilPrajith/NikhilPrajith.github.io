import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Prajith Kumar — Software Engineer",
  description:
    "Nikhil Prajith Kumar is a software engineer building thoughtful experiences across iOS and the web. Explore selected projects and get in touch.",
  openGraph: {
    title: "Nikhil Prajith Kumar — Software Engineer",
    description: "Thoughtful software for the way people actually use it.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
