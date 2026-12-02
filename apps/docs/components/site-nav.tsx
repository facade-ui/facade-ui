"use client"

/**
 * The docs sidebar.
 *
 * Groups are Base UI Collapsibles, closed by default so the whole catalogue —
 * more than sixty items — does not arrive as one unscrollable wall. "Getting started"
 * opens on load, and so does whichever group holds the current page: landing on
 * a component from a link or a search result and finding the sidebar unable to
 * tell you where you are would be worse than the wall.
 *
 * a11y: a `<nav>` with an accessible name, and the current page marked with
 * `aria-current="page"` so it is announced, not merely highlighted. Group
 * headings are real `<h2>`s containing the disclosure button, so the sidebar can
 * be navigated by heading and each group's expanded state is announced. On small
 * screens it collapses into a Base UI Dialog — a real modal with the focus trap,
 * Escape handling, scroll lock and focus restoration a drawer needs.
 * The drawer also carries the GitHub link, which the header drops below `lg`.
 */

import { Collapsible } from "@base-ui/react/collapsible"
import { Dialog } from "@base-ui/react/dialog"
import { ChevronDownIcon, ExternalLinkIcon, MenuIcon, XIcon } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import type { NavGroup } from "@/lib/registry"
import { GITHUB_URL } from "@/lib/registry-shared"
import { buttonVariants } from "@registry/ui/button"
import { cn } from "@registry/lib/utils"

const GUIDE_LINKS = [
  { href: "/docs/installation", label: "Installation" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/docs/customise", label: "Theme customiser" },
  { href: "/docs/accessibility", label: "Accessibility" },
  { href: "/docs/agents", label: "For AI agents" },
] as const

export interface SiteNavProps {
  groups: NavGroup[]
}

interface NavGroupLink {
  key: string
  href: Route
  label: string
}

function NavGroupSection({
  title,
  links,
  pathname,
  startOpen,
  onNavigate,
}: {
  title: string
  links: NavGroupLink[]
  pathname: string
  startOpen: boolean
  onNavigate?: () => void
}) {
  // Only the first value counts: the group holding the page you arrived on
  // opens, and nothing snaps shut or springs open as you navigate. Held in
  // state because Base UI logs an error if `defaultOpen` changes after mount.
  const holdsCurrentPage = links.some((link) => link.href === pathname)
  const [initialOpen] = useState(startOpen || holdsCurrentPage)

  return (
    <Collapsible.Root defaultOpen={initialOpen} className="flex flex-col">
      <h2>
        <Collapsible.Trigger className="group flex min-h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          {title}
          <ChevronDownIcon
            aria-hidden
            focusable="false"
            className="size-4 text-muted-foreground transition-transform duration-facade-fast ease-facade-out group-data-[panel-open]:rotate-180"
          />
        </Collapsible.Trigger>
      </h2>

      <Collapsible.Panel className="h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-facade-base ease-facade-out data-[ending-style]:h-0 data-[starting-style]:h-0">
        <div className="flex flex-col gap-0.5 pt-1">
          {links.map((link) => (
            <NavLink
              key={link.key}
              href={link.href}
              label={link.label}
              active={pathname === link.href}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

function NavList({ groups, onNavigate }: SiteNavProps & { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex flex-col gap-2">
      <NavGroupSection
        title="Getting started"
        startOpen
        pathname={pathname}
        onNavigate={onNavigate}
        links={GUIDE_LINKS.map((link) => ({
          key: link.href,
          href: link.href,
          label: link.label,
        }))}
      />

      {groups.map((group) => (
        <NavGroupSection
          key={group.title}
          title={group.title}
          startOpen={false}
          pathname={pathname}
          onNavigate={onNavigate}
          links={group.items.map((item) => ({
            key: item.name,
            href: item.href,
            label: item.title,
          }))}
        />
      ))}
    </div>
  )
}

function NavLink({
  href,
  label,
  active,
  onNavigate,
}: {
  href: Route
  label: string
  active: boolean
  onNavigate?: () => void
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        active
          ? "bg-secondary font-medium text-secondary-foreground"
          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
      )}
    >
      {label}
    </Link>
  )
}

export function SiteNav({ groups }: SiteNavProps) {
  return (
    <nav aria-label="Documentation" className="hidden lg:block">
      <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pr-4 pb-10">
        <NavList groups={groups} />
      </div>
    </nav>
  )
}

export function SiteNavMobile({ groups }: SiteNavProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Open navigation"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
      >
        <MenuIcon aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-facade-base data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-[min(20rem,85vw)] flex-col gap-6 overflow-y-auto border-r bg-background p-6 transition-transform duration-facade-base ease-facade-out data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-base font-semibold">Documentation</Dialog.Title>
            <Dialog.Close
              aria-label="Close navigation"
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              <XIcon aria-hidden />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Browse Facade UI components and guides.
          </Dialog.Description>
          <NavList groups={groups} />
          <div className="mt-auto border-t border-border pt-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-9 items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </span>
              <ExternalLinkIcon aria-hidden focusable="false" className="size-4" />
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
