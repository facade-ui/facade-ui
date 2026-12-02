/**
 * `cn` must know Facade's custom theme utilities. Plain tailwind-merge reads
 * `text-display-sm` as a colour and leaves `py-section` unmerged.
 */

import { describe, expect, it } from "vitest"

import { cn } from "./utils"

describe("cn", () => {
  it.each(["text-display-sm", "text-display-md", "text-display-lg", "text-display-xl"])(
    "keeps a text colour next to %s in either order",
    (size) => {
      expect(cn("text-foreground", size)).toBe(`text-foreground ${size}`)
      expect(cn(size, "text-foreground")).toBe(`${size} text-foreground`)
    },
  )

  it("lets a later font size replace a display size, and the reverse", () => {
    expect(cn("text-display-lg", "text-4xl")).toBe("text-4xl")
    expect(cn("text-4xl", "text-display-lg")).toBe("text-display-lg")
  })

  it.each([
    ["py-section", "py-12"],
    ["py-section-lg", "py-0"],
    ["px-gutter", "px-6"],
    ["-mx-gutter", "-mx-4"],
    ["max-w-facade", "max-w-3xl"],
    ["ease-facade-out", "ease-in"],
    ["duration-facade-fast", "duration-300"],
  ])("lets a caller's class replace %s", (token, override) => {
    expect(cn(token, override)).toBe(override)
    expect(cn(override, token)).toBe(token)
  })
})
