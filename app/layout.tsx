import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://u21657344.github.io/grandma-yogi-support/"),
  title: {
    default: "Move with Grandma Yogi",
    template: "%s · Move with Grandma Yogi",
  },
  description:
    "Official privacy, subscription terms, support, and wellness information for the Move with Grandma Yogi iPhone app.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Move with Grandma Yogi",
    description: "Feel good in your body, every day.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Move with Grandma Yogi",
    description: "Feel good in your body, every day.",
    images: ["/og.png"],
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
