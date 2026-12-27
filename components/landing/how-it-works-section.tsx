"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useActiveInView } from "@/hooks/use-active-in-view";
import { howItWorksSteps } from "@/lib/how-it-works";

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isActive = useActiveInView(sectionRef);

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
    if (!isActive) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % howItWorksSteps.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[oklch(0.09_0.01_260)] py-[1px] text-white lg:py-[1px]"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-white/[0.02] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="relative mb-0 grid items-end gap-4 lg:mb-0 lg:grid-cols-2 lg:gap-0">
          <div className="relative z-30 overflow-visible pb-0 lg:pb-[20px] lg:pr-12">
            <h2
              className={`relative z-30 font-display text-6xl leading-[0.85] tracking-tight transition-all delay-100 duration-1000 md:text-7xl lg:text-[128px] ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
              }`}
            >
              <span className="block">Xalqaro ish</span>
              <span className="block text-[0.62em] leading-[1.1] text-white/30">imkoniyatlari</span>
            </h2>
          </div>

          <div
            className={`relative z-0 h-[380px] overflow-hidden transition-all delay-200 duration-1000 lg:h-[720px] ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src="/images/lift.jpg"
              loading="lazy"
              decoding="async"
              alt=""
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-full w-full object-contain object-bottom"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[oklch(0.09_0.01_260)] via-transparent to-transparent" />
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {howItWorksSteps.map((step, index) => (
            <Link
              key={step.slug}
              href={`/how-it-works/${step.slug}`}
              onMouseEnter={() => setActiveStep(index)}
              onFocus={() => setActiveStep(index)}
              className={`relative block border p-8 text-left transition-all duration-500 lg:p-12 ${
                activeStep === index
                  ? "border-white/60 bg-[#000000]"
                  : "border-white/25 bg-[#000000] hover:border-white/50"
              }`}
            >
              <div className="mb-8 flex items-center gap-4">
                <span
                  className={`font-display text-4xl transition-colors duration-300 ${
                    activeStep === index ? "text-white" : "text-white/20"
                  }`}
                >
                  {step.number}
                </span>
                <div className="h-px flex-1 overflow-hidden bg-white/10">
                  {activeStep === index && (
                    <div className="animate-progress h-full bg-white/70" />
                  )}
                </div>
              </div>

              <h3 className="mb-2 font-display text-3xl lg:text-4xl">{step.title}</h3>
              <span className="mb-6 block font-display text-xl text-white/40">{step.subtitle}</span>

              <p
                className={`leading-relaxed text-white/60 transition-opacity duration-300 ${
                  activeStep === index ? "opacity-100" : "opacity-60"
                }`}
              >
                {step.description}
              </p>

              <span className="mt-6 inline-block font-mono text-xs text-white/40">
                Batafsil →
              </span>

              <div
                className={`absolute bottom-0 left-0 right-0 h-1 origin-left bg-white transition-transform duration-500 ${
                  activeStep === index ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        .animate-progress {
          animation: progress 6s linear forwards;
        }
      `}</style>
    </section>
  );
}
