import {
  ArrowRight,
  ArrowUpRight,
  LineChart,
  Repeat,
  Route,
  ShieldCheck,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { DottedPattern } from "@/components/ui/dotted-pattern";

type ProjectLink = { label: string; href: string };

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  category: string;
  title: string;
  description: string;
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  meta: string;
  links: ProjectLink[];
};

const PROJECTS: Project[] = [
  {
    id: "sentinel",
    icon: ShieldCheck,
    iconLabel: "Sentinel",
    category: "AI agent security",
    title:
      "Trajectory-governed authority for AI agents: don't trust the agent, don't block it, control its authority.",
    description:
      "A non-bypassable proxy that compares every tool call to attack and safe precedents with Moss retrieval, and narrows only the risky authority so the real task still finishes.",
    problem:
      "Agents rarely fail on one bad action. A chain of individually allowed steps can still leak data, and static permissions can't see it.",
    approach:
      "A non-bypassable proxy enforces a task-scoped capability ceiling. Each tool call is compared to attack and safe precedents using Moss retrieval.",
    result:
      "Narrows only the risky authority, such as stripping PII from an approved request, so the legitimate task still finishes.",
    stack: ["Python", "FastAPI", "Moss", "Docker"],
    meta: "YC × Moss '26 finalist",
    links: [
      { label: "Code", href: "https://github.com/saurabhsharad/sentinel" },
      { label: "Live app", href: "https://sentinel-zrri.onrender.com" },
      { label: "Demo", href: "https://youtu.be/v5xE2jWmj6Q" },
    ],
  },
  {
    id: "llm-gateway",
    icon: Route,
    iconLabel: "LLM Gateway",
    category: "LLM infrastructure",
    title:
      "One API in front of multiple LLM providers, with the auth, logging and monitoring a real product needs.",
    description:
      "A FastAPI gateway that puts Gemini and Groq behind standardized REST APIs, with API-key auth, PostgreSQL persistence, token and latency tracking, and 74 automated tests.",
    problem:
      "Every provider has its own SDK, request format and errors, which makes switching models painful.",
    approach:
      "Provider abstraction and a model registry for Gemini and Groq, plus API-key auth, PostgreSQL persistence and token and latency tracking.",
    result:
      "Standardized REST APIs, a React/Vite frontend with live model discovery, and 74 automated backend tests.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React"],
    meta: "Backend & GenAI",
    links: [
      { label: "Code", href: "https://github.com/saurabhsharad/llm-gateway" },
    ],
  },
  {
    id: "finance",
    icon: LineChart,
    iconLabel: "City Finance ML",
    category: "Data science · Explainable ML",
    title:
      "A five-phase ML pipeline that groups Indian cities by financial vulnerability, and explains why.",
    description:
      "K-Means groups cities as Stable, At Risk or Vulnerable, XGBoost and Random Forest classify them, and SHAP explains each prediction. I found and fixed a data-leakage bug along the way.",
    problem:
      "Cost of living and financial stress vary widely across city tiers, but there's no simple way to see which cities are at risk, or why.",
    approach:
      "EDA and feature engineering, then K-Means clustering. XGBoost and Random Forest classify the clusters, and SHAP explains each prediction.",
    result:
      "Fixed a data-leakage bug by splitting before any fitting. ANOVA tests confirmed significant expense disparities across city tiers.",
    stack: ["scikit-learn", "XGBoost", "SHAP", "Pandas"],
    meta: "Machine learning",
    links: [
      {
        label: "Code",
        href: "https://github.com/saurabhsharad/Financial-analysis-of-different-cities",
      },
    ],
  },
  {
    id: "dsa",
    icon: Repeat,
    iconLabel: "DSA Spaced Repetition",
    category: "Full-stack · RAG",
    title:
      "Anki for DSA: schedules problem reviews and gives hints without spoiling the answer.",
    description:
      "A Spring Boot platform with a difficulty-aware spaced repetition algorithm, and RAG over the Gemini API that produces Socratic hints grounded in the problem.",
    problem:
      "You solve a problem once and forget the pattern two weeks later.",
    approach:
      "A difficulty-aware spaced repetition algorithm with progressive intervals and automatic reset for missed reviews.",
    result:
      "RAG with the Gemini API and custom JPQL retrieval produces Socratic hints grounded in the problem.",
    stack: ["Java", "Spring Boot", "MySQL", "Gemini"],
    meta: "Full-stack",
    links: [
      {
        label: "Code",
        href: "https://github.com/saurabhsharad/Dsa-Spaced-Repetition-Tool",
      },
    ],
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
  detailed?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
  detailed = false,
}: ProjectsProps): ReactNode {
  return (
    <section id="projects" className="relative w-full scroll-mt-28">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              Selected work
            </h2>
            <p className="max-w-[36ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              Backend systems, LLM infrastructure and ML pipelines. Each one
              links to its code.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              detailed={detailed}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Problem, approach and result for each
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  detailed,
}: {
  project: Project;
  index: number;
  detailed: boolean;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
            <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
          <span className="ml-auto text-[12px] tracking-tight text-foreground/45">
            0{index + 1}
          </span>
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/[0.03] ring-1"
          style={{ aspectRatio: 16 / 10 }}
        >
          <div className="project-card__image-inner">
            <DottedPattern size={12} className="absolute inset-0" />
            <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
              <span className="w-fit rounded-full border border-foreground/10 bg-background px-3 py-1 text-[12px] tracking-tight text-foreground/70">
                {project.category}
              </span>
              <div className="flex flex-col gap-4">
                <span className="font-serif text-[2rem] font-medium leading-none tracking-tight text-foreground sm:text-[2.5rem]">
                  {project.iconLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-foreground px-2.5 py-1 text-[12px] font-medium tracking-tight text-background"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          {detailed ? (
            <dl className="mt-1 flex flex-col gap-3">
              {(
                [
                  ["Problem", project.problem],
                  ["Approach", project.approach],
                  ["Result", project.result],
                ] as const
              ).map(([label, text]) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <dt className="text-[12px] font-semibold uppercase tracking-wider text-foreground/45">
                    {label}
                  </dt>
                  <dd className="text-[14px] leading-normal tracking-tight text-foreground/70 sm:text-[15px]">
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
              {project.description}
            </p>
          )}
        </div>

        <footer className="flex flex-wrap items-center gap-2 px-1 pb-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group inline-flex items-center gap-1 rounded-lg border border-foreground/8 px-3 py-1.5 text-[13px] font-medium tracking-tight text-foreground transition-colors hover:bg-foreground/5"
            >
              {link.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          ))}
          <span className="ml-auto text-[12px] tracking-tight text-foreground/50">
            {project.meta}
          </span>
        </footer>
      </article>
    </FadeIn>
  );
}
