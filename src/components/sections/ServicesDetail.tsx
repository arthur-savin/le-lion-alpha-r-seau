import { Button } from "@/components/ui/button";
import { SERVICE_SECTIONS } from "@/lib/services";
import { cn } from "@/lib/utils";

export function ServicesDetail() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-12 lg:flex-row">
        <aside className="lg:w-64 lg:shrink-0">
          <nav
            aria-label="Navigation des services"
            className="sticky top-28 rounded-xl border border-border bg-white p-4"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Sommaire
            </p>
            <ul className="space-y-1">
              {SERVICE_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex-1 space-y-16">
          {SERVICE_SECTIONS.map((section, index) => (
            <article
              key={section.id}
              id={section.id}
              className={cn(
                "scroll-mt-28 rounded-xl border border-border bg-white p-6 md:p-8",
                index % 2 === 1 && "bg-muted/50"
              )}
            >
              <h2
                className="mb-4 text-2xl font-bold text-primary md:text-3xl"
                style={{ fontFamily: "var(--font-archivo-black)" }}
              >
                {section.title}
              </h2>

              {section.note && (
                <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                  {section.note}
                </p>
              )}

              <p className="mb-6 leading-relaxed text-muted-foreground">
                {section.intro}
              </p>

              <p className="mb-3 text-sm font-semibold text-primary">
                Prestations
              </p>
              <ul className="mb-6 space-y-2">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {section.highlights && section.highlights.length > 0 && (
                <>
                  <p className="mb-3 text-sm font-semibold text-primary">
                    Nos engagements
                  </p>
                  <ul className="mb-6 space-y-2 rounded-lg border border-border bg-muted/40 p-4">
                    {section.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm text-muted-foreground"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <p className="mb-6 text-sm text-muted-foreground">
                <strong className="text-foreground">Cibles :</strong>{" "}
                {section.clients}
              </p>

              <Button asChild>
                <a href="/#contact">
                  Demander un devis — {section.title}
                </a>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
