import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { ServicesDetail } from "@/components/sections/ServicesDetail";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Électricité générale, télécoms, domotique, bornes de recharge et énergies durables — Lyon et périphérie.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <div className="bg-primary py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1
            className="mb-4 text-4xl font-bold sm:text-5xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Nos services
          </h1>
          <p className="max-w-2xl text-primary-foreground/80">
            Cinq pôles d&apos;expertise pour les professionnels du bâtiment,
            les collectivités et les particuliers sur Lyon et sa périphérie.
            Devis gratuit sur demande.
          </p>
        </div>
      </div>

      <ServicesDetail />

      <div className="bg-muted py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-bold text-primary">
            Un projet en tête ?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Contactez-nous pour un devis gratuit et personnalisé.
          </p>
          <Button asChild size="lg">
            <a href="/#contact">Demander un devis gratuit</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
