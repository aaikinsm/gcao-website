"use client";

import Link from "next/link";
import { Sora } from "next/font/google";
import { SankofaFooter } from "@/components/previews/SankofaFooter";
import { SankofaHeader } from "@/components/previews/SankofaHeader";
import { useSankofaAppearance } from "@/components/previews/sankofaThemeContext";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sankofa",
});

const display = { fontFamily: "var(--font-sankofa), sans-serif" };

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { theme, t, basePath } = useSankofaAppearance();

  return (
    <div className={`${sora.variable} ${t.page}`}>
      <SankofaHeader
        theme={theme}
        basePath={basePath}
        headerClass={t.header}
        logoTextClass={t.logoText}
        navClass={t.nav}
        donateClass={t.donateOutline}
        menuBgClass={t.menuBg}
      />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-36 md:px-10">
        <p className={`text-[13px] font-semibold uppercase tracking-[0.28em] ${t.eyebrow}`}>
          Something went wrong
        </p>
        <h1 className={`mt-4 text-4xl tracking-tight md:text-6xl ${t.heroTitle}`} style={display}>
          We hit a snag
        </h1>
        <p className={`mt-6 text-lg leading-relaxed ${t.sectionMuted}`}>
          This page did not load as expected. Try again, or head back to the home page. If it keeps
          happening, write to{" "}
          <a href="mailto:info@gcaocanada.org" className="underline underline-offset-4">
            info@gcaocanada.org
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className={`inline-flex rounded-full px-6 py-3 text-sm font-semibold ${t.ctaPrimary}`}
          >
            Try again
          </button>
          <Link
            href="/"
            className={`inline-flex rounded-full px-6 py-3 text-sm font-semibold ${t.donateOutline}`}
          >
            Back to the home page
          </Link>
        </div>
      </main>
      <SankofaFooter theme={theme} tokens={t} basePath={basePath} />
    </div>
  );
}
