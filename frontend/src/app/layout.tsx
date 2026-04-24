import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Map Web App",
  description: "Frontend starter for the Map Web App project."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
