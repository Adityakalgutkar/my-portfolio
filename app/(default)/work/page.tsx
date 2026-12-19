import type { Metadata } from "next";
import ProjectCard from "@/components/site/project-card";
import { ContactCta, PageIntro } from "@/components/site/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, online stores and redesigns by Aditya Kalgutkar.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro title="Work">
        <p>
          A selection of recent projects: event and charity websites, online stores and one
          experiment of my own. Each page explains what the project is and what I did.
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
