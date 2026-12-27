"use client";

import { useEffect, useState, useRef } from "react";
import { useActiveInView } from "@/hooks/use-active-in-view";

function GridBackground({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!active) {
      cancelAnimationFrame(frameRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const gridSize = 80;
    let lastFrame = 0;

    const render = (now: number) => {
      if (!active) return;
      if (now - lastFrame < 50) {
        frameRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrame = now;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      ctx.clearRect(0, 0, width, height);
      const time = timeRef.current;

      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          const wave = Math.sin(x * 0.01 + y * 0.01 + time) * 0.5 + 0.5;
          const size = 1 + wave * 2;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
          ctx.fill();
        }
      }

      timeRef.current += 0.02;
      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export function MetricsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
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

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-black py-32 lg:py-40">
      <GridBackground active={isActive} />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-20 grid gap-8 lg:mb-32 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-1">
            <h2
              className={`font-display text-6xl leading-[0.95] tracking-tight text-white transition-all duration-1000 md:text-7xl lg:text-[140px] ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              Real-time
              <br />
              <span className="text-white/50">agent metrics.</span>
            </h2>
          </div>
        </div>

        <div
          className={`w-full transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-full overflow-hidden rounded-2xl border border-black bg-foreground/[0.02]">
            <img
              src="/images/bil.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-[260px] w-full object-cover object-center sm:h-[320px] lg:h-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
