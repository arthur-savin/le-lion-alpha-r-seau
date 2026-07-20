import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { INTERVENTION_ZONES, SITE } from "@/lib/constants";

export function ZoneIntervention() {
  return (
    <section id="zone" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-4">
              Zone d&apos;intervention
            </Badge>
            <h2
              className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Lyon et sa périphérie
            </h2>
            <p className="mb-6 text-muted-foreground">
              Basés à {SITE.location}, nous intervenons rapidement sur
              l&apos;ensemble de la métropole lyonnaise et ses communes
              environnantes.
            </p>

            <div className="mb-6 flex items-start gap-3 rounded-lg border border-border bg-muted p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-semibold text-primary">Coordonnées</p>
                <p className="text-sm text-muted-foreground">{SITE.address}</p>
                <p className="text-sm text-muted-foreground">
                  Base opérationnelle : {SITE.headquarters}
                </p>
              </div>
            </div>

            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-primary">
              Secteurs desservis
            </h3>
            <ul className="flex flex-wrap gap-2">
              {INTERVENTION_ZONES.map((zone) => (
                <li key={zone}>
                  <span className="inline-block rounded-full border border-border bg-white px-3 py-1 text-sm text-foreground">
                    {zone}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Et communes limitrophes — contactez-nous pour confirmer votre
              secteur.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
            <iframe
              title="Carte de la zone d'intervention — Lyon et Rhône"
              src="https://www.openstreetmap.org/export/embed.html?bbox=4.72%2C45.62%2C5.05%2C45.82&layer=mapnik&marker=45.696%2C4.944"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
