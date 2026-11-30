"use client";

import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ChannelShowcase } from "@/components/ui/ChannelShowcase";

interface WorkProject {
  title: string;
  description: string;
  category?: string;
  tools: string[];
  year: string;
  link: string;
  image: string;
  video?: string;
}

interface WorkVideo {
  title: string;
  link: string;
  thumbnail: string;
  views: string;
}

interface WorkChannel {
  name: string;
  milestone: string;
  description: string;
  image: string;
  link?: string;
  popularLabel?: string;
  videos: WorkVideo[];
  reels?: WorkVideo[];
  isInstagram?: boolean;
}

interface WorkCategory {
  title: string;
  description: string;
  type?: string;
  channels?: WorkChannel[];
  projects?: WorkProject[];
}

interface WorkProps {
  data: {
    projects?: WorkProject[];
    workCategories?: WorkCategory[];
  };
}

export function Work({ data }: WorkProps) {
  // Editor mode: categorized work
  if (data.workCategories) {
    return (
      <section id="work" className="py-[var(--section-gap)]">
        <div className="mx-auto max-w-[var(--container)] px-6">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Selected Work
            </h2>
          </Reveal>

          <div className="mt-16 space-y-20">
            {data.workCategories.map((category) => (
              <div key={category.title}>
                <Reveal>
                  <div className="flex items-baseline gap-4 mb-8">
                    <h3 className="font-display text-2xl font-semibold">
                      {category.title}
                    </h3>
                    <span className="text-sm text-text-tertiary">
                      {category.description}
                    </span>
                  </div>
                </Reveal>

                {category.type === "channel-showcase" ? (
                  <ChannelShowcase channels={category.channels ?? []} />
                ) : (
                  <div className={`grid gap-4 ${
                    category.title === "Short Format"
                      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4"
                      : category.title === "Long Format" || category.title === "After Effects Projects"
                        ? "grid-cols-2 md:grid-cols-2"
                        : "grid-cols-1 md:grid-cols-2"
                  }`}>
                    {(category.projects ?? []).map((project, pi: number) => (
                        <Reveal key={project.title} delay={pi * 0.1} className="h-full">
                          <ProjectCard project={project} />
                        </Reveal>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Dev mode: flat project list
  return (
    <section id="work" className="py-[var(--section-gap)]">
      <div className="mx-auto max-w-[var(--container)] px-6">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Selected Work
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {(data.projects ?? []).map((project, i: number) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
