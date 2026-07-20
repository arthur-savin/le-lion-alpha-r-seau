import { MessageSquareOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function TestimonialsEmpty() {
  return (
    <section id="avis" className="py-16 md:py-24" aria-labelledby="avis-heading">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Badge variant="outline" className="mb-4">
          Avis clients
        </Badge>
        <h2
          id="avis-heading"
          className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
          style={{ fontFamily: "var(--font-archivo-black)" }}
        >
          Ce que disent nos clients
        </h2>
        <div className="rounded-xl border border-dashed border-border bg-muted p-10">
          <MessageSquareOff
            className="mx-auto mb-4 h-12 w-12 text-muted-foreground"
            aria-hidden
          />
          <p className="text-muted-foreground">
            Aucun avis client vérifié n&apos;est disponible pour le moment.
            Cette section sera complétée dès que des témoignages auront été
            collectés et validés par le client.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            [À compléter : avis Google / témoignages clients]
          </p>
        </div>
      </div>
    </section>
  );
}
