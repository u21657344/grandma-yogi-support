import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Grandma Yogi",
    template: "%s · Grandma Yogi",
  },
  description:
    "Official privacy, subscription terms, support, and AI transparency information for the Grandma Yogi iPhone app.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
