"use client";

import { useEffect, useState, KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IMAGES } from "@/lib/constants";

const GALLERY_IMAGES = IMAGES.realisations.map((img, index) => ({
  id: index + 1,
  url: img.src,
  title: img.title,
  category: img.category,
}));

export function RealisationsGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = GALLERY_IMAGES.find((img) => img.id === selectedId);

  const handleNext = () => {
    if (selectedId === null) return;
    const idx = GALLERY_IMAGES.findIndex((img) => img.id === selectedId);
    const next = GALLERY_IMAGES[(idx + 1) % GALLERY_IMAGES.length];
    setSelectedId(next.id);
  };

  const handlePrev = () => {
    if (selectedId === null) return;
    const idx = GALLERY_IMAGES.findIndex((img) => img.id === selectedId);
    const prev =
      GALLERY_IMAGES[(idx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length];
    setSelectedId(prev.id);
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLDivElement>,
    id: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  useEffect(() => {
    if (selectedId === null) return;

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedId(null);
        return;
      }
      if (e.key === "ArrowRight") {
        setSelectedId((current) => {
          if (current === null) return current;
          const idx = GALLERY_IMAGES.findIndex((img) => img.id === current);
          return GALLERY_IMAGES[(idx + 1) % GALLERY_IMAGES.length].id;
        });
        return;
      }
      if (e.key === "ArrowLeft") {
        setSelectedId((current) => {
          if (current === null) return current;
          const idx = GALLERY_IMAGES.findIndex((img) => img.id === current);
          return GALLERY_IMAGES[
            (idx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
          ].id;
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedId]);

  return (
    <section id="realisations" className="bg-primary py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4 border-white/20 bg-white/10 text-white">
            Réalisations
          </Badge>
          <h2
            className="mb-4 text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: "var(--font-archivo-black)" }}
          >
            Nos chantiers
          </h2>
          <p className="mx-auto max-w-2xl text-primary-foreground/70">
            Quelques réalisations de nos équipes sur le terrain — électricité,
            réseaux et sécurité.
          </p>
        </div>

        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Galerie de réalisations"
        >
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              role="listitem"
            >
              <Card
                className="group relative cursor-pointer overflow-hidden border-white/10 bg-white/5"
                onClick={() => setSelectedId(image.id)}
                onKeyDown={(e) => handleKeyDown(e, image.id)}
                role="button"
                tabIndex={0}
                aria-label={`Voir ${image.title}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Overlay hover — desktop uniquement */}
                  <div className="absolute inset-0 hidden flex-col items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100 md:flex">
                    <ZoomIn className="mb-2 h-8 w-8" aria-hidden />
                    <p className="font-semibold">{image.title}</p>
                    <Badge variant="outline" className="mt-1 border-white/30 text-white">
                      {image.category}
                    </Badge>
                  </div>
                </div>
                {/* Légende sous l'image — lisible sur mobile */}
                <div className="space-y-1 p-3 md:hidden">
                  <p className="text-sm font-semibold leading-snug text-white">
                    {image.title}
                  </p>
                  <p className="text-xs text-primary-foreground/70">
                    {image.category}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-4"
            onClick={() => setSelectedId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu : ${selected.title}`}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full min-w-0 max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2 z-10 bg-black/40 text-white hover:bg-white/10 sm:-top-12 sm:right-0 sm:bg-transparent"
                onClick={() => setSelectedId(null)}
                aria-label="Fermer"
              >
                <X className="h-6 w-6" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-1/2 left-1 z-10 -translate-y-1/2 bg-black/40 text-white hover:bg-white/10 sm:left-2 md:-left-14 md:bg-transparent"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Image précédente"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-1/2 right-1 z-10 -translate-y-1/2 bg-black/40 text-white hover:bg-white/10 sm:right-2 md:-right-14 md:bg-transparent"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Image suivante"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
              <Image
                src={selected.url}
                alt={selected.title}
                width={1200}
                height={800}
                className="mx-auto h-auto max-h-[70vh] w-full max-w-full rounded-lg object-contain sm:max-h-[80vh]"
              />
              <p className="mt-3 px-2 text-center text-base font-semibold text-white sm:mt-4 sm:text-lg">
                {selected.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
