import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Badge variant="outline" className="mb-4">
          Pourquoi nous choisir
        </Badge>
        <div className="mb-12 max-w-2xl">
          <h2
            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Un partenaire de confiance pour vos chantiers
          </h2>
          <p className="text-muted-foreground">
            Professionnels du bâtiment, collectivités et particuliers font
            appel à LAR pour la qualité de nos interventions et notre
            réactivité sur le terrain.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.title} className="flex gap-4">
              <span
                className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10"
                aria-hidden
              >
                <Check className="h-4 w-4 text-primary" />
              </span>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
