import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPANY, IMAGES, SITE } from "@/lib/constants";

export function AboutSection() {
  return (
    <section id="a-propos" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={IMAGES.about}
              alt={`Équipe ${SITE.shortName} — techniciens en équipement de protection sur chantier`}
              fill
              unoptimized
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <Badge variant="outline" className="mb-4">
              À propos
            </Badge>
            <h2
              className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              {SITE.name}
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              {COMPANY.founding} {COMPANY.experience}
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              {COMPANY.expertise}
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              {COMPANY.clients}
            </p>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              {COMPANY.mission}
            </p>

            <h3 className="mb-3 text-lg font-bold text-primary">
              Nos valeurs
            </h3>
            <ul className="mb-8 space-y-2 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Qualité</strong> — des
                interventions conformes aux normes en vigueur (NF C 15-100)
              </li>
              <li>
                <strong className="text-foreground">Sécurité</strong> — la
                protection des personnes et des biens avant tout
              </li>
              <li>
                <strong className="text-foreground">Réactivité</strong> —
                dépannage et interventions dans les meilleurs délais
              </li>
              <li>
                <strong className="text-foreground">Proximité</strong> —
                implantés à {SITE.headquarters}, au service de Lyon et sa
                périphérie
              </li>
            </ul>

            <Button asChild variant="primary">
              <Link href="/jean-diallo">Découvrir Jean Diallo, dirigeant</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
