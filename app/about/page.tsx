import { Achievements } from "@/components/about/achievements";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About Saurabh Sharad: experience, education, skills and stack.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Saurabh Sharad</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                An <strong className="font-semibold text-foreground">IT student at Manipal Institute of Technology</strong> (class of 2027) who likes the layer where an LLM stops being a demo and starts being a system: with <strong className="font-semibold text-foreground">auth, logging, tests and a clear contract</strong>.
              </p>
              <p>
                Most of what I build is <strong className="font-semibold text-foreground">backend work</strong>: REST APIs in FastAPI and Spring Boot, data in PostgreSQL and MySQL, and LLM features like <strong className="font-semibold text-foreground">RAG, grounded prompting and multi-provider routing</strong> on top. I also build ML pipelines, with explainability and clean evaluation.
              </p>
              <p>
                I was a <strong className="font-semibold text-foreground">finalist at YC &times; Moss &rsquo;26</strong>, I&rsquo;ve solved 200+ LeetCode problems, and I&rsquo;m now <strong className="font-semibold text-foreground">looking for SDE and AI/ML roles</strong>.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Achievements />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
