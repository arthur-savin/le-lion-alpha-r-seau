"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Car, Shield, Sun, Wifi, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SERVICE_POLES } from "@/lib/constants";

const ICONS = { Zap, Wifi, Shield, Car, Sun } as const;

export function ServicesPreview() {
  return (
    <section id="services" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2
            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Nos domaines d&apos;expertise
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Cinq pôles de compétences pour répondre à tous vos besoins en
            électricité, réseaux, sécurité et mobilité électrique.
          </p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {SERVICE_POLES.map((service) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS];
            return (
              <motion.div
                key={service.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`Illustration — ${service.title}`}
                      fill
                      unoptimized={service.image.startsWith("/images/")}
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-primary/30" />
                    <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 p-2">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="mb-2 text-lg font-bold text-primary">
                      {service.title}
                    </h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
                    >
                      En savoir plus
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Voir tous nos services
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
