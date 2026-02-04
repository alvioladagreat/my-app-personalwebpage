import type { Metadata } from "next";
import "./globals.css";
import HeaderFooter from "./components/headerfooter";


export const metadata: Metadata = {
title: "My Website",
description: "Next.js Starter Template",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <HeaderFooter type="header" />


          <main className="flex-1">{children}</main>

        <HeaderFooter type="footer" />
      </body>
    </html>
  );
}

