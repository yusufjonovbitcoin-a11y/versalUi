"use client";

import { useEffect, useState } from "react";

const heroImages = ["/images/hero1.webp", "/images/hero2.webp", "/images/hero3.webp"];

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImages[activeHeroImage]}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-opacity duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[70%] bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-32 lg:px-12 lg:py-40">
        <div className="lg:max-w-[55%]">
          <div
            className={`mb-8 transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/60">
              <span className="h-px w-8 bg-white/30" />
              xususiy bandlik agentligi
            </span>
          </div>

          <div className="mb-12">
            <h1
              className={`text-left font-display text-[clamp(2rem,6vw,7rem)] leading-[0.92] tracking-tight text-white transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <span className="block whitespace-nowrap">O&apos;zbekistondagi eng isonchli</span>
              <span className="block whitespace-nowrap">xususiy bandlik agentligi</span>
            </h1>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-12 left-0 right-0 px-6 transition-all duration-700 delay-500 lg:px-12 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-start gap-10 lg:gap-20">
          {[
            { value: "3500+", label: "autonomous agents active" },
            { value: "99.7%", label: "distributed uptime" },
            { value: "<50ms", label: "execution latency" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-display text-3xl text-white lg:text-4xl">{stat.value}</span>
              <span className="text-xs leading-tight text-white/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
