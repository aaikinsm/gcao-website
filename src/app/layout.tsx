import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { SankofaThemeProvider } from "@/components/previews/sankofaThemeContext";
import { SkipLink } from "@/components/shared/SkipLink";
import { authOrigin } from "@/lib/auth-url";
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

const siteDescription =
  "The Ghanaian-Canadian Association of Ontario strengthens communities through social, cultural, and educational programs.";

export const metadata: Metadata = {
  metadataBase: new URL(
    authOrigin() || process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  ),
  title: { default: SITE_NAME, template: "%s · GCAO" },
  description: siteDescription,
  applicationName: "GCAO",
  openGraph: {
    title: SITE_NAME,
    description: siteDescription,
    siteName: SITE_NAME,
    locale: "en_CA",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: siteDescription,
    images: [DEFAULT_SHARE_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans`}>
        <SankofaThemeProvider>
          <SkipLink />
          {children}
        </SankofaThemeProvider>
      </body>
    </html>
  );
}
