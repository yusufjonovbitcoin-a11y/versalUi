"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fetchPublicVacancies, resolveImageUrl } from "@/lib/api";
import type { Vacancy } from "@/lib/vacancies";

function VacancyCard({ vacancy }: { vacancy: Vacancy }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03] transition-colors hover:border-foreground/20 hover:bg-foreground/[0.05]">
      <div className="relative aspect-[16/10] w-full shrink-0">
        <Image
          src={resolveImageUrl(vacancy.image)}
          alt={vacancy.imageAlt}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/60 px-3 py-1 text-xs font-mono text-white backdrop-blur-sm">
          {vacancy.employmentType}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <h3 className="text-xl font-semibold tracking-tight lg:text-2xl">{vacancy.title}</h3>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0" />
            {vacancy.city}, {vacancy.country}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 shrink-0" />
            {vacancy.experience}
          </span>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {vacancy.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {vacancy.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-foreground/10 px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-foreground/10 pt-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Maosh
            </p>
            <p className="text-lg font-semibold text-white">{vacancy.salary}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0 border-foreground/20 bg-transparent hover:bg-foreground/5"
            asChild
          >
            <a href="#pricing">Batafsil</a>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function VacanciesSection() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetchPublicVacancies()
      .then(setVacancies)
      .catch((e) => setError(e instanceof Error ? e.message : "Vakansiyalar yuklanmadi"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, vacancies.length]);

  return (
    <section
      id="vakansiyalar"
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-16 lg:mb-20">
          <span
            className={`mb-8 inline-flex items-center gap-4 font-mono text-sm text-muted-foreground transition-all duration-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="h-px w-12 bg-foreground/20" />
            Vakansiyalar
          </span>

          <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <h2
              className={`font-display text-5xl leading-[0.95] tracking-tight transition-all duration-1000 md:text-6xl lg:text-7xl xl:text-8xl ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              Ochiq
              <br />
              <span className="text-muted-foreground">ish o&apos;rinlari.</span>
            </h2>

            <p
              className={`max-w-lg text-lg leading-relaxed text-muted-foreground transition-all duration-1000 delay-100 lg:text-xl ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              Saytga kirgan har bir kishi hozirgi vakansiyalarni ko&apos;rishi mumkin.
              Yon tomonga suring yoki tugmalar bilan boshqa ishlarni ko&apos;ring.
            </p>
          </div>
        </div>

        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {loading ? (
            <p className="text-white/50">Vakansiyalar yuklanmoqda...</p>
          ) : error ? (
            <p className="text-red-400">{error}</p>
          ) : vacancies.length === 0 ? (
            <p className="text-white/50">Hozircha ochiq vakansiyalar yo&apos;q.</p>
          ) : (
            <div className="relative">
              <Carousel
                setApi={setApi}
                opts={{ align: "start", loop: vacancies.length > 1, dragFree: false }}
                className="w-full"
              >
                <CarouselContent className="-ml-4 cursor-grab active:cursor-grabbing md:-ml-6">
                  {vacancies.map((vacancy) => (
                    <CarouselItem
                      key={vacancy.id}
                      className="basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-1/3"
                    >
                      <VacancyCard vacancy={vacancy} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="absolute -left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full border-foreground/20 bg-black/80 shadow-lg backdrop-blur-sm hover:bg-black md:flex lg:-left-5"
                onClick={() => api?.scrollPrev()}
                aria-label="Oldingi vakansiya"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="absolute -right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full border-foreground/20 bg-black/80 shadow-lg backdrop-blur-sm hover:bg-black md:flex lg:-right-5"
                onClick={() => api?.scrollNext()}
                aria-label="Keyingi vakansiya"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>

              <div className="mt-8 flex items-center justify-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full border-foreground/20 bg-transparent md:hidden"
                  onClick={() => api?.scrollPrev()}
                  aria-label="Oldingi vakansiya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                <div className="flex items-center gap-2">
                  {vacancies.map((vacancy, index) => (
                    <button
                      key={vacancy.id}
                      type="button"
                      onClick={() => api?.scrollTo(index)}
                      aria-label={`${vacancy.title} vakansiyasiga o'tish`}
                      aria-current={current === index ? "true" : undefined}
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        current === index
                          ? "w-8 bg-white"
                          : "w-2 bg-foreground/25 hover:bg-foreground/40",
                      )}
                    />
                  ))}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full border-foreground/20 bg-transparent md:hidden"
                  onClick={() => api?.scrollNext()}
                  aria-label="Keyingi vakansiya"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
