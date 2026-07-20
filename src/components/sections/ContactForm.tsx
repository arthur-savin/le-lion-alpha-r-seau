"use client";

import { FormEvent, useState } from "react";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { NEED_TYPES, SITE } from "@/lib/constants";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          needType: data.get("needType"),
          message: data.get("message"),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Erreur lors de l'envoi");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Une erreur est survenue"
      );
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-20">
          <div className="lg:max-w-md">
            <h2
              className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Contact &amp; devis
            </h2>
            <p className="mb-8 text-muted-foreground">
              Pour toute demande de devis gratuit — électricité, domotique,
              bornes de recharge ou dépannage — contactez-nous. Nous vous
              recontactons rapidement.
            </p>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-semibold text-primary">Adresse</p>
                  <p className="text-muted-foreground">{SITE.address}</p>
                  <p className="text-xs text-muted-foreground">
                    Siège opérationnel : {SITE.headquarters}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-semibold text-primary">Téléphone</p>
                  <p>
                    <a
                      href={`tel:${SITE.phoneHref}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {SITE.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {SITE.phoneSecondary}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-semibold text-primary">Email</p>
                  <p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {SITE.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${SITE.emailPro}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {SITE.emailPro}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-semibold text-primary">Horaires</p>
                  <p className="text-muted-foreground">{SITE.hours}</p>
                  <p className="text-muted-foreground">{SITE.hoursClosed}</p>
                </div>
              </li>
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-xl flex-col gap-5 rounded-xl border border-border bg-white p-4 shadow-sm sm:p-6 md:p-8"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nom *</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Votre nom"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="06 00 00 00 00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="votre@email.fr"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="needType">Type de besoin *</Label>
              <select
                id="needType"
                name="needType"
                required
                className="flex h-11 w-full rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                defaultValue=""
              >
                <option value="" disabled>
                  Sélectionnez un type de besoin
                </option>
                {NEED_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                name="message"
                required
                placeholder="Décrivez votre projet ou votre besoin de dépannage..."
              />
            </div>

            {status === "success" && (
              <p
                className="rounded-md bg-green-50 p-3 text-sm text-green-800"
                role="status"
              >
                Votre message a bien été envoyé. Nous vous recontacterons
                rapidement.
              </p>
            )}
            {status === "error" && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-800" role="alert">
                {errorMessage}
              </p>
            )}

            <Button type="submit" disabled={status === "loading"} className="w-full">
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Envoi en cours...
                </>
              ) : (
                "Envoyer ma demande"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
