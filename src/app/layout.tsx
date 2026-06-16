import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TextureOverlay } from "@/components/TextureOverlay";
import { Navigation } from "@/components/Navigation";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Dendy Dharmawan — Software Engineer & Creative Developer",
  description:
    "Portfolio of Dendy Dharmawan — Software Engineer, Creative Developer, and Photographer. Building the future one commit at a time.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@700,600,500,400&f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TextureOverlay />
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
