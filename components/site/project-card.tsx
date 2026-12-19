import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project: p, priority }: { project: Project; priority?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface">
        {p.image ? (
          <Image
            src={p.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 34rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-sm text-muted">Launching soon</span>
        )}
      </div>
      <h3 className="mt-4 text-[1.1rem] font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">
        {p.name}
      </h3>
      <p className="mt-0.5 text-[0.95rem] text-muted">{p.kind}</p>
    </Link>
  );
}
