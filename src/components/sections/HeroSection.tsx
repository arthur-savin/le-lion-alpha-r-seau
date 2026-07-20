import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IMAGES, SITE } from "@/lib/constants";

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen overflow-hidden bg-white pt-24"
    >
      <div className="grid min-h-[calc(100vh-6rem)] lg:grid-cols-2">
        <div className="relative flex flex-col justify-center bg-primary px-4 py-12 sm:px-10 sm:py-16 lg:px-16">
          <span className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/50 sm:tracking-[0.25em]">
            {SITE.location}
          </span>

          <h1
            className="mb-6 text-balance text-3xl leading-tight text-white sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Votre partenaire électricité &amp; réseaux sur Lyon
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
            Électricité générale · Télécoms &amp; fibre · Sécurité &amp;
            domotique · Bornes de recharge — pour les professionnels du
            bâtiment, les collectivités et les particuliers.
          </p>

          <dl className="mb-10 divide-y divide-primary-foreground/10 border-t border-primary-foreground/10">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs uppercase tracking-wider text-primary-foreground/50">
                Expérience
              </dt>
              <dd className="shrink-0 text-sm font-semibold text-white">
                10+ ans
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs uppercase tracking-wider text-primary-foreground/50">
                Disponibilité
              </dt>
              <dd className="shrink-0 text-right text-sm font-semibold text-white">
                7j/7 — dépannage
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-xs uppercase tracking-wider text-primary-foreground/50">
                Zone
              </dt>
              <dd className="shrink-0 text-right text-sm font-semibold text-white">
                Lyon &amp; périphérie
              </dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="/#contact">Devis gratuit</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-primary-foreground/30 text-white hover:bg-white hover:text-primary sm:w-auto"
            >
              <a href={`tel:${SITE.phoneHref}`}>
                <span className="sm:hidden">Appeler</span>
                <span className="hidden sm:inline">
                  Appeler — {SITE.phone}
                </span>
              </a>
            </Button>
          </div>
        </div>

        <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-0">
          <Image
            src={IMAGES.hero}
            alt="Chantier Le Lion Alpha Réseau BTP"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-primary/20" />
        </div>
      </div>
    </section>
  );
}
