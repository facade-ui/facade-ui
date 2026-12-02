/**
 * `cn` — the single class-merging helper every Facade UI component uses.
 *
 * clsx resolves conditionals; tailwind-merge resolves Tailwind conflicts so a
 * caller's `className` always wins over a component's defaults.
 *
 * A superset of shadcn/ui's `cn`, so installing over a shadcn project loses
 * nothing; it also knows Facade's theme utilities (`text-display-*`, `py-section`, …).
 *
 * Dependencies: clsx, tailwind-merge.
 */

import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Mirrors the custom names in tokens/globals.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-sm", "display-md", "display-lg", "display-xl"],
      spacing: ["section-sm", "section", "section-lg", "gutter"],
      container: ["facade"],
      ease: ["facade-out", "facade-in-out", "facade-spring"],
    },
    classGroups: {
      duration: [{ duration: ["facade-fast", "facade-base", "facade-slow"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Turns heading text into a stable DOM id for `aria-labelledby`.
 *
 * Sections are server components, so `useId()` is unavailable — and a hydration-
 * stable id derived from content is preferable anyway. Pass an explicit `id` to
 * a section when two headings on one page would otherwise slugify identically.
 */
export function slugId(text: string, prefix = "facade"): string {
  const slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48)
  return slug ? `${prefix}-${slug}` : `${prefix}-section`
}
