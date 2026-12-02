"use client"

import { FadeIn } from "@registry/motion/fade-in"
import { Reveal } from "@registry/motion/reveal"
import { Stagger, StaggerItem } from "@registry/motion/stagger"

const items = ["Composable", "Accessible", "Themeable", "Framework-neutral"]

export function Demo() {
  return (
    <div className="flex flex-col gap-10">
      <FadeIn className="rounded-lg bg-accent px-4 py-3 text-sm font-medium text-accent-foreground">
        FadeIn — plays on mount
      </FadeIn>

      <Stagger as="ul" trigger="mount" className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <StaggerItem
            key={item}
            as="li"
            className="rounded-lg border bg-card px-4 py-3 text-sm font-medium"
          >
            {item}
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal
        direction="left"
        className="rounded-lg bg-accent px-4 py-3 text-sm font-medium text-accent-foreground"
      >
        Reveal — plays once, when scrolled into view
      </Reveal>
    </div>
  )
}
