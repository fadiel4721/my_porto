"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/motion/FadeUp";
import { projects } from "@/data/content";

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="section-padding border-t border-white/5">
      <div className="section-container">
        <FadeUp>
          <SectionLabel>Selected Projects</SectionLabel>
          <h2 className="mb-16 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight">
            Case studies &amp; builds
          </h2>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const isLarge = project.size === "large";
            const isExpanded = expandedId === project.id;

            return (
              <FadeUp
                key={project.id}
                delay={index * 0.1}
                className={isLarge ? "md:col-span-2" : ""}
              >
                <article
                  className={`group cursor-pointer overflow-hidden rounded-sm bg-surface transition-transform duration-300 ${
                    !prefersReducedMotion ? "hover:scale-[1.02]" : ""
                  }`}
                  onClick={() => toggleProject(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleProject(project.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isLarge ? "aspect-[21/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes={
                        isLarge
                          ? "(max-width: 768px) 100vw, 1200px"
                          : "(max-width: 768px) 100vw, 600px"
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <span className="mb-2 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
                        {project.tag}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground md:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {project.role} · {project.period}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <p className="text-sm leading-relaxed text-muted md:text-base">
                      {project.summary}
                    </p>

                    <button
                      type="button"
                      className="mt-4 text-sm font-medium text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleProject(project.id);
                      }}
                    >
                      {isExpanded ? "Hide details ↑" : "View case study ↓"}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 space-y-6 border-t border-white/10 pt-6">
                            <div>
                              <h4 className="text-xs font-medium uppercase tracking-wider text-accent">
                                Problem
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium uppercase tracking-wider text-accent">
                                Approach
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {project.approach}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium uppercase tracking-wider text-accent">
                                Tools
                              </h4>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {project.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-xs font-medium uppercase tracking-wider text-accent">
                                Result
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {project.result}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
