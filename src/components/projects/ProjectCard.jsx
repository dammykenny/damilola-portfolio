import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function CardLink({ href, label, external, primary }) {
  const className = primary
    ? "inline-flex items-center gap-1.5 rounded-md bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-deep"
    : "inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-2 text-sm font-medium text-navy transition hover:border-navy/40";

  const content = (
    <>
      {label}
      {external && <ArrowUpRight size={14} aria-hidden="true" />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function Visual({ image, imageAlt, pipeline, caseStudyHref, title, featured }) {
  if (image) {
    return (
      <Link href={caseStudyHref} aria-label={`${title} case study`} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </Link>
    );
  }

  return (
    <div className="flex flex-col justify-center rounded-lg border border-line bg-surface p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">How it works</p>
      <ol className="mt-3 space-y-1.5">
        {pipeline.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-sm text-body">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[10px] font-semibold text-white">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ProjectCard(props) {
  const { kicker, title, tagline, summary, status, stack, links, featured } = props;

  const text = (
    <div className="flex flex-1 flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{kicker}</p>
      <h3 className={`mt-2 font-serif font-semibold text-navy ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
        {title}
      </h3>
      <p className="mt-2 font-medium text-foreground">{tagline}</p>
      <p className="mt-3 text-[15px] leading-7 text-body">{summary}</p>

      <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
        {status}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((item) => (
          <li key={item} className="rounded bg-surface px-2.5 py-1 text-xs text-body">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {links.map((link, i) => (
          <CardLink key={link.label} {...link} primary={i === 0} />
        ))}
      </div>
    </div>
  );

  if (featured) {
    return (
      <article className="grid gap-8 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
        {text}
        <Visual {...props} />
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 shadow-sm">
      <Visual {...props} />
      {text}
    </article>
  );
}
