import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relay Token Price Comparison",
  description: "Compare AI API relay service pricing across providers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
