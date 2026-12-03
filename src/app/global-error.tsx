"use client";

const css = `
  :root { --bg: #fbf7ef; --fg: #06110d; --muted: #4a5a52; --accent: #006b3f; --accent-fg: #ffffff; }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #06110d; --fg: #efede4; --muted: #b8c2bb; --accent: #fcd116; --accent-fg: #06110d; }
  }
  body { margin: 0; background: var(--bg); color: var(--fg); font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { max-width: 40rem; margin: 0 auto; padding: 8rem 1.5rem 4rem; }
  h1 { font-size: clamp(2rem, 6vw, 3.25rem); line-height: 1.1; margin: 0 0 1.25rem; }
  p { color: var(--muted); font-size: 1.125rem; line-height: 1.6; margin: 0 0 2rem; }
  a { color: inherit; }
  button { background: var(--accent); color: var(--accent-fg); border: 0; border-radius: 999px; padding: 0.8rem 1.5rem; font-size: 0.9rem; font-weight: 600; cursor: pointer; }
  button:focus-visible, a:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
`;

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <style>{css}</style>
        <main>
          <h1>We hit a snag</h1>
          <p>
            The site did not load as expected. Try again, or write to{" "}
            <a href="mailto:info@gcaocanada.org">info@gcaocanada.org</a> if it keeps happening.
          </p>
          <button type="button" onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
