/** Bare layout: a template page is the template, with a toolbar at the bottom. */
export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-background">{children}</div>
}
