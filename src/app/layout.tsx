import type { Metadata } from "next";
import { Kiwi_Maru } from "next/font/google";
import "./globals.css";




export const metadata: Metadata = {
  title: "席替えオンライン",
  description: "席替えをオンライン上でできます",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width,initial-scale=1"/>
      </head>

      <body
        
      >
        {children}
      </body>
    </html>
  );
}
