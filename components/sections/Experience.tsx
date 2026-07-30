import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { experiences } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-white/5">
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Work Experience</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Professional journey
          </h2>
        </FadeUp>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-accent/30 md:left-[7px]" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <FadeUp key={exp.id} delay={index * 0.1}>
                <article className="relative pl-8 md:pl-12">
                  <div className="absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background md:left-[7px]" />

                  <div className="rounded-sm bg-surface p-6 md:p-8">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-accent">{exp.company}</p>
                        <p className="text-sm text-muted">
                          {exp.location} ({exp.type})
                        </p>
                      </div>
                      <p className="shrink-0 text-sm text-muted">{exp.period}</p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {exp.achievements.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-muted md:text-base"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
