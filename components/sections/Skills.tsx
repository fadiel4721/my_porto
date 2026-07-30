import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { technicalSkills, softSkills } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-white/5">
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Skills</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Technical &amp; interpersonal
          </h2>
        </FadeUp>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeUp delay={0.1}>
            <div>
              <h3 className="mb-8 text-lg font-semibold text-foreground">
                Technical Skills
              </h3>
              <div className="space-y-8">
                {Object.entries(technicalSkills).map(([category, skills]) => (
                  <div key={category}>
                    <p className="mb-3 text-xs uppercase tracking-wider text-accent">
                      {category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div>
              <h3 className="mb-8 text-lg font-semibold text-foreground">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-accent/20 bg-accent/5 px-5 py-3 text-sm text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
