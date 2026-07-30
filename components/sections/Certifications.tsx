import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { Button } from "@/components/ui/Button";
import {
  certifications,
  certificatesCollectionLink,
  achievement,
} from "@/data/content";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding border-t border-white/5"
    >
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Certifications &amp; Achievements</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Credentials &amp; recognition
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <article className="mb-8 rounded-sm border border-accent/30 bg-accent/5 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                  Featured Achievement
                </span>
                <h3 className="mt-3 text-xl font-bold text-foreground md:text-2xl">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-muted">{achievement.event}</p>
                <p className="text-sm text-muted">{achievement.date}</p>
              </div>
              <Button href={achievement.link} external variant="ghost">
                Lihat Sertifikat
              </Button>
            </div>
          </article>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <FadeUp key={cert.id} delay={0.1 + index * 0.05}>
              <article className="h-full rounded-sm bg-surface p-5 transition-colors hover:border-accent/30 border border-transparent">
                <p className="font-medium text-foreground">{cert.name}</p>
                {cert.issuer && (
                  <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                )}
                <p className="mt-3 text-xs text-accent">{cert.year}</p>
              </article>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <div className="mt-10">
            <Button href={certificatesCollectionLink} external variant="ghost">
              Lihat Semua Sertifikat
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
