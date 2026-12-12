import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared section layout: the title sits in a narrow left column on large
 * screens and the content runs beside it, so every section lines up.
 */
export function Section({ id, title, intro, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <header className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
            {intro && <p className="mt-3 max-w-md text-muted-foreground">{intro}</p>}
          </header>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
