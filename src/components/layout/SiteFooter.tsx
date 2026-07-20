import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { NavLink } from "@/components/ui/nav-link";
import { IMAGES, SITE } from "@/lib/constants";

const FOOTER_LINKS = {
  navigation: [
    { label: "Accueil", href: "/#accueil" },
    { label: "Services", href: "/services" },
    { label: "Réalisations", href: "/#realisations" },
    { label: "À propos", href: "/#a-propos" },
    { label: "Contact", href: "/#contact" },
    { label: "Jean Diallo", href: "/jean-diallo" },
  ],
  legal: [
    { label: "Mentions légales", href: "/#mentions" as const },
    { label: "Politique de confidentialité", href: null },
  ],
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="mentions" className="mt-auto border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="inline-block rounded-lg bg-white p-3">
              <Image
                src={IMAGES.logoHorizontal}
                alt={SITE.name}
                width={180}
                height={48}
                className="h-10 w-auto max-w-[180px] object-contain sm:h-12"
              />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-primary-foreground/80">
              {SITE.name} — électricité générale, télécoms/réseaux et sécurité.
              Intervention sur Lyon et sa périphérie depuis Saint-Priest (69).
            </p>
            <p className="text-xs text-primary-foreground/60">
              SIRET : {SITE.siret}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
              Plan du site
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.navigation.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  {SITE.address}
                  <br />
                  <span className="text-primary-foreground/60">
                    {SITE.headquarters}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <a href={`tel:${SITE.phoneHref}`} className="hover:text-white">
                    {SITE.phone}
                  </a>
                  <br />
                  <a
                    href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`}
                    className="hover:text-white"
                  >
                    {SITE.phoneSecondary}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                  <br />
                  <a
                    href={`mailto:${SITE.emailPro}`}
                    className="hover:text-white"
                  >
                    {SITE.emailPro}
                  </a>
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-primary-foreground/60">
              {SITE.hours}
              <br />
              {SITE.hoursClosed}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/20 pt-8 text-xs text-primary-foreground/60 sm:flex-row">
          <p>
            &copy; {year} {SITE.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
            {FOOTER_LINKS.legal.map((link) =>
              link.href ? (
                <NavLink
                  key={link.label}
                  href={link.href}
                  className="hover:text-white"
                >
                  {link.label}
                </NavLink>
              ) : (
                <span
                  key={link.label}
                  className="cursor-not-allowed text-primary-foreground/50"
                  title="[À compléter : URL politique de confidentialité]"
                >
                  {link.label}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
