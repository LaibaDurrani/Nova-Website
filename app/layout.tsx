import type { Metadata } from "next";
import { Poppins, JetBrains_Mono, Outfit } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

// Rounded geometric face for the "Nova" wordmark, to match the logo mark's curves.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Nova",
    default: "Nova — A Lightweight ECS Game Engine",
  },
  description:
    "Nova is a lightweight, high-performance, ECS-based game engine written entirely in C++.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-engine.vercel.app"
  ),
  openGraph: {
    siteName: "Nova Engine",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        {/*
          RootProvider from fumadocs-ui wraps next-themes ThemeProvider.
          defaultTheme="dark" ensures the site starts dark.
          attribute="class" means next-themes adds "dark"/"light" class to <html>.
        */}
        <RootProvider
          theme={{
            defaultTheme: "dark",
            attribute: "class",
            enableSystem: false,
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
