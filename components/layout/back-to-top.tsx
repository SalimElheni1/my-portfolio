"use client";

import { useSyncExternalStore } from "react";
import { ArrowUpIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

// Shown once the reader is roughly a screen down the page.
const SHOW_AFTER_PX = 400;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const isScrolledDown = () => window.scrollY > SHOW_AFTER_PX;
// hidden in the server render, so it never flashes in before hydration
const isScrolledDownOnServer = () => false;

export function BackToTop() {
  const visible = useSyncExternalStore(subscribe, isScrolledDown, isScrolledDownOnServer);

  function scrollToTop() {
    // smooth unless the reader prefers reduced motion (html scroll-behavior in globals.css)
    window.scrollTo({ top: 0 });
    // The button hides at the top, so hand keyboard focus to the first link
    // in the header rather than dropping it on <body>.
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      // out of the tab order and the accessibility tree while hidden
      inert={!visible}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-11 items-center justify-center rounded-lg bg-surface text-ink shadow-card ring-1 ring-inset ring-line2 transition-[opacity,translate,background-color] duration-200 hover:bg-surface2 md:right-8 md:bottom-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ArrowUpIcon size={14} />
    </button>
  );
}
