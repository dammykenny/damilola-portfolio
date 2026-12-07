"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ProjectScreenshots({
  title = "Project evidence",
  status,
  screenshots,
}) {
  return (
    <div className="border-t border-line pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">
            {title}
          </p>
          <p className="mt-1 text-sm text-body">
            Real interface captures from the project build.
          </p>
        </div>

        {status ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
            {status}
          </span>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {screenshots.map((shot) => (
          <a
            key={shot.src}
            href={shot.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-lg border border-line bg-white transition hover:border-navy/30 hover:shadow-md"
            aria-label={`Open ${shot.alt}`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
              <span className="text-sm text-foreground">
                {shot.label}
              </span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="text-muted transition group-hover:text-navy"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
