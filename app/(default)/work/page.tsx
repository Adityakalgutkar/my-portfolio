import type { Metadata } from "next";
import ProjectCard from "@/components/site/project-card";
import { ContactCta, PageIntro } from "@/components/site/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies of websites, online stores and redesigns by Aditya Kalgutkar.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Work">
        <p>
          Recent projects for events, charities, schools and online stores, plus one
          experiment of my own. Each case study explains the goal, what I did and how it
          turned out.
        </p>
      </PageIntro>

      <div className="container-page pb-20 md:pb-28">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-y-16">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i < 2} />
          ))}
        </div>
      </div>

      <ContactCta />
    </>
  );
}
