"use client";

import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import ReduxProvider from "@/components/ReduxProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "900", "800", "500"],
});

const gothicA1 = localFont({
  src: [
    {
      path: "./fonts/GothicA1-Thin.ttf",
      weight: "100",
    },
    {
      path: "./fonts/GothicA1-ExtraLight.ttf",
      weight: "200",
    },
    {
      path: "./fonts/GothicA1-Regular.ttf",
      weight: "400",
    },
    {
      path: "./fonts/GothicA1-Medium.ttf",
      weight: "500",
    },
    {
      path: "./fonts/GothicA1-SemiBold.ttf",
      weight: "600",
    },
    {
      path: "./fonts/GothicA1-Bold.ttf",
      weight: "700",
    },
    {
      path: "./fonts/GothicA1-Black.ttf",
      weight: "900",
    },
  ],
  variable: "--font-gothic-a1",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${gothicA1.variable} ${montserrat.variable} ${geistMono.variable} antialiased`}
      >
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
