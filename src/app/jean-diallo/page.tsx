import type { Metadata } from "next";
import Image from "next/image";
import { Award, Briefcase, Mail, Phone, Quote, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPANY, IMAGES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Jean Diallo",
  description:
    "Jean Diallo, dirigeant du Lion Alpha Réseau BTP — électricité, télécoms et bornes de recharge à Lyon.",
};

export default function JeanDialloPage() {
  return (
    <div className="pt-24">
      <div className="bg-primary py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge
            variant="outline"
            className="mb-4 border-white/20 bg-white/10 text-white"
          >
            Dirigeant
          </Badge>
          <h1
            className="mb-2 text-4xl font-bold sm:text-5xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Jean Diallo
          </h1>
          <p className="text-primary-foreground/80">
            Fondateur et dirigeant — {SITE.name}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="mb-16 grid items-start gap-10 lg:grid-cols-[300px_1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-xl bg-muted">
            <Image
              src={IMAGES.about}
              alt="Jean Diallo et l'équipe LAR sur chantier"
              fill
              unoptimized
              className="object-cover object-center"
              sizes="300px"
            />
          </div>

          <div>
            <div className="mb-8 flex gap-3 rounded-xl border-l-4 border-accent bg-muted p-4 sm:p-6">
              <Quote className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden />
              <blockquote className="text-base italic text-foreground sm:text-lg">
                « Faire confiance à l&apos;expérience et à la passion pour
                l&apos;innovation pour concrétiser vos projets électriques,
                qu&apos;il s&apos;agisse de moderniser un habitat ou de
                déployer des solutions professionnelles sur mesure. »
              </blockquote>
            </div>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Jean Diallo dirige {SITE.name}, entreprise d&apos;électricité
              basée à {SITE.headquarters} et intervenant sur Lyon et sa
              périphérie. {COMPANY.founding} {COMPANY.experience}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Sous son impulsion, LAR accompagne particuliers, professionnels du
              bâtiment et collectivités sur l&apos;ensemble des métiers de
              l&apos;électricité générale, des télécoms, de la domotique, de la
              sécurité et de la pose de bornes de recharge pour véhicules
              électriques.
            </p>

            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden />
                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="text-primary hover:underline"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden />
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-primary hover:underline"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="parcours-heading">
          <div className="mb-6 flex items-center gap-3">
            <Briefcase className="h-6 w-6 text-primary" aria-hidden />
            <h2
              id="parcours-heading"
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Parcours professionnel
            </h2>
          </div>
          <div className="space-y-4 rounded-xl border border-border bg-white p-6">
            <p className="text-muted-foreground">
              [À compléter : détail du parcours personnel de Jean Diallo —
              formation, expériences antérieures et dates]
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="border-l-2 border-primary/30 pl-4">
                <strong className="text-foreground">
                  Fondateur &amp; dirigeant — {SITE.shortName}
                </strong>
                <br />
                Électricité générale, télécoms, domotique et bornes de recharge
                — Lyon et périphérie
              </li>
              <li className="border-l-2 border-primary/30 pl-4">
                Plus de 10 ans d&apos;expérience dans le secteur de
                l&apos;électricité et du BTP
              </li>
              <li className="border-l-2 border-primary/30 pl-4">
                Expertise reconnue en installation, maintenance et dépannage
                électrique pour particuliers et professionnels
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="vision-heading">
          <div className="mb-6 flex items-center gap-3">
            <Target className="h-6 w-6 text-primary" aria-hidden />
            <h2
              id="vision-heading"
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Vision &amp; valeurs
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted p-6">
              <h3 className="mb-2 font-bold text-primary">Vision</h3>
              <p className="text-sm text-muted-foreground">
                {COMPANY.mission}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted p-6">
              <h3 className="mb-2 font-bold text-primary">Valeurs</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Respect strict des normes et réglementations en vigueur</li>
                <li>Fiabilité, sécurité et précision sur chaque chantier</li>
                <li>Écoute des besoins et solutions sur mesure</li>
                <li>Engagement pour la mobilité électrique et les solutions durables</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12" aria-labelledby="certifications-heading">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-6 w-6 text-primary" aria-hidden />
            <h2
              id="certifications-heading"
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Certifications &amp; qualifications
            </h2>
          </div>
          <div className="rounded-xl border border-border bg-muted p-6">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Électricien certifié et qualifié — installations conformes NF C 15-100</li>
              <li>Qualifications pour l&apos;installation de bornes de recharge électrique</li>
              <li>Habilitations nécessaires pour la rénovation et la mise aux normes [À compléter : détail des certifications]</li>
            </ul>
          </div>
        </section>

        <div className="text-center">
          <Button asChild variant="primary" size="lg">
            <a href="/#contact">Prendre contact avec LAR</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
