import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Homes | Premium Villa Plots in Trichy",
  description:
    "Carefully planned villa plot developments in Trichy: Prime Estate, Prime Meadows and Prime Garden.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/montserrat-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
