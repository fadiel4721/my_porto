import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { CountUp } from "@/components/ui/CountUp";
import {
  siteConfig,
  education,
  languages,
  stats,
} from "@/data/content";

export function About() {
  return (
    <section id="about" className="section-padding border-t border-white/5">
      <div className="section-container">
        <FadeUp>
          <SectionLabel>About</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Crafting solutions with precision &amp; reliability
          </h2>
        </FadeUp>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeUp delay={0.1}>
            <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-sm bg-surface">
              <Image
                src={siteConfig.profileImage}
                alt={`${siteConfig.name} profile photo`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <p className="absolute bottom-4 left-4 right-4 text-center text-xs text-muted">
                Replace with your photo in /public/profile/
              </p>
            </div>
          </FadeUp>

          <div>
            <FadeUp delay={0.2}>
              <p className="text-base leading-relaxed text-muted md:text-lg">
                {siteConfig.aboutBio}
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-foreground md:text-3xl">
                      <CountUp
                        end={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.label === "GPA" ? 2 : 0}
                      />
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="mt-10 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-accent">
                    Education
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    {education.school} — {education.degree}
                  </p>
                  <p className="text-sm text-muted">
                    {education.period} · GPA{" "}
                    <CountUp
                      end={education.gpa}
                      suffix={`/${education.gpaMax.toFixed(2)}`}
                      decimals={2}
                    />
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-accent">
                    Languages
                  </p>
                  <ul className="mt-2 space-y-1">
                    {languages.map((lang) => (
                      <li key={lang.name} className="text-sm text-muted">
                        <span className="text-foreground">{lang.name}</span> —{" "}
                        {lang.level}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
