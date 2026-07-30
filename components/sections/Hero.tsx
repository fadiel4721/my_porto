"use client";

import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeUp } from "@/components/motion/FadeUp";
import { siteConfig, skillMarquee } from "@/data/content";

export function Hero() {
  const doubledMarquee = [...skillMarquee, ...skillMarquee];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center section-padding overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg noise-bg pointer-events-none" />

      <div className="section-container relative z-10 pt-20">
        <FadeUp>
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {siteConfig.eyebrow}
          </p>
        </FadeUp>

        <TextReveal
          text={siteConfig.name}
          className="text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight text-foreground"
          delay={0.1}
        />

        <FadeUp delay={0.3}>
          <h2 className="mt-4 max-w-3xl text-[clamp(1.25rem,3vw,2rem)] font-medium leading-tight tracking-tight text-muted">
            {siteConfig.heroHeadline}
          </h2>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {siteConfig.heroBio}
          </p>
        </FadeUp>

        <FadeUp delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#projects">View Work</Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
          </div>
        </FadeUp>
      </div>

      <div className="relative z-10 mt-16 overflow-hidden border-t border-white/5 py-6">
        <div className="marquee-track flex w-max gap-4">
          {doubledMarquee.map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="shrink-0 rounded-full border border-white/10 bg-surface px-5 py-2 text-sm text-muted"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
