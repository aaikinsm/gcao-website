"use client";

import type { MouseEvent } from "react";

/**
 * Keyboard shortcut past the header. Pages put their content right after the header,
 * so the target is the header's next sibling.
 */
export function SkipLink() {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.querySelector("header")?.nextElementSibling;
    if (!(target instanceof HTMLElement)) return;
    event.preventDefault();
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }

  return (
    <a
      href="#main-content"
      onClick={onClick}
      className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-[#FCD116] px-5 py-3 text-sm font-semibold text-[#06110D] shadow-lg transition-transform focus:translate-y-0"
    >
      Skip to main content
    </a>
  );
}
