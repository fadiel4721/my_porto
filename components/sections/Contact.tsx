import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/content";

export function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="section-padding border-t border-white/5">
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Contact</SectionLabel>
          <h2 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
            Let&apos;s build something together.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Available for opportunities in fullstack development and automation
            engineering. Reach out — I&apos;d love to connect.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={`mailto:${siteConfig.email}`}>Send Email</Button>
            <Button href={siteConfig.linkedin} external variant="ghost">
              LinkedIn
            </Button>
            <Button href={siteConfig.github} external variant="ghost">
              GitHub
            </Button>
          </div>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div className="mt-24 flex flex-col gap-2 border-t border-white/5 pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p>Built with Next.js &amp; TypeScript</p>
          </div>
        </FadeUp>
      </div>
    </footer>
  );
}
