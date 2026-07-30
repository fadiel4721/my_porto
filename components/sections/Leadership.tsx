import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { leadershipRoles } from "@/data/content";

export function Leadership() {
  return (
    <section
      id="leadership"
      className="section-padding border-t border-white/5"
    >
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Leadership &amp; Organization</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Beyond the code
          </h2>
        </FadeUp>

        <div className="space-y-6">
          {leadershipRoles.map((role, index) => (
            <FadeUp key={role.id} delay={index * 0.1}>
              <article className="group rounded-sm border border-white/5 bg-surface p-6 transition-colors hover:border-accent/20 md:p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {role.title}
                    </h3>
                    <p className="text-accent">{role.organization}</p>
                  </div>
                  <p className="shrink-0 text-sm text-muted">{role.period}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                  {role.description}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
