import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

/** Compact project card used on the Work page. */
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
            sizes="(min-width: 1184px) 34rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-sm text-muted">Launching soon</span>
        )}
      </div>
      <p className="mt-4 text-sm text-muted">
        {p.kind} · {p.year}
      </p>
      <h3 className="mt-1 font-serif text-[1.6rem] font-normal leading-tight tracking-[-0.01em] text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
        {p.name}
      </h3>
      <p className="mt-2 max-w-[48ch] text-[0.98rem] leading-relaxed">{p.role}</p>
    </Link>
  );
}
