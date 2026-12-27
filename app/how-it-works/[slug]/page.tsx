import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getHowItWorksStep, howItWorksSteps } from "@/lib/how-it-works";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return howItWorksSteps.map((step) => ({ slug: step.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const step = getHowItWorksStep(slug);
  if (!step) return { title: "Sahifa topilmadi" };

  return {
    title: `${step.title} ${step.subtitle} | COMPUTE`,
    description: step.description,
  };
}

export default async function HowItWorksStepPage({ params }: PageProps) {
  const { slug } = await params;
  const step = getHowItWorksStep(slug);
  if (!step) notFound();

  const currentIndex = howItWorksSteps.findIndex((item) => item.slug === slug);
  const prevStep = currentIndex > 0 ? howItWorksSteps[currentIndex - 1] : null;
  const nextStep =
    currentIndex < howItWorksSteps.length - 1 ? howItWorksSteps[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-[900px] px-6 py-16 lg:px-12 lg:py-24">
        <Link
          href="/#how-it-works"
          className="mb-10 inline-flex items-center gap-2 font-mono text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>

        <p className="mb-4 font-mono text-sm text-white/40">{step.number}</p>
        <h1 className="font-display text-5xl leading-tight tracking-tight md:text-6xl lg:text-7xl">
          {step.title}
          <span className="block text-white/40">{step.subtitle}</span>
        </h1>

        <p className="mt-8 text-lg leading-relaxed text-white/70">{step.description}</p>

        <ul className="mt-10 space-y-4 border-t border-white/10 pt-10">
          {step.details.map((detail) => (
            <li key={detail} className="flex gap-3 text-white/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
              {detail}
            </li>
          ))}
        </ul>

        <div className="mt-12 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
          <div className="border-b border-white/10 px-4 py-3 font-mono text-xs text-white/40">
            Example
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-white/80">
            <code>{step.code}</code>
          </pre>
        </div>

        <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-10">
          {prevStep ? (
            <Link
              href={`/how-it-works/${prevStep.slug}`}
              className="rounded-full border border-white/20 px-6 py-3 text-sm transition-colors hover:border-white/50"
            >
              ← {prevStep.title}
            </Link>
          ) : (
            <span />
          )}
          {nextStep ? (
            <Link
              href={`/how-it-works/${nextStep.slug}`}
              className="ml-auto rounded-full border border-white/20 px-6 py-3 text-sm transition-colors hover:border-white/50"
            >
              {nextStep.title} →
            </Link>
          ) : null}
        </div>
      </div>
    </main>
  );
}
