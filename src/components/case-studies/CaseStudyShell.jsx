import Link from "next/link";
import SectionLabel from "@/components/layout/SectionLabel";
import ProjectScreenshots from "@/components/projects/ProjectScreenshots";

export default function CaseStudyShell({
  number,
  eyebrow,
  title,
  summary,
  status,
  stack,
  problem,
  system,
  decisions,
  outcome,
  progress,
  screenshots = [],
  liveUrl,
  repoUrl,
}) {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10 lg:py-16">
        <Link
          href="/#work"
          className="text-sm font-medium text-navy hover:underline"
        >
          ← Back to all projects
        </Link>

        <header className="mt-12 max-w-4xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-navy sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-body">{summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              {status}
            </span>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-line px-4 py-2 text-sm font-medium text-navy transition hover:border-navy/40"
              >
                Open application ↗
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-line px-4 py-2 text-sm font-medium text-navy transition hover:border-navy/40"
              >
                View source ↗
              </a>
            )}
          </div>
        </header>

        {screenshots.length > 0 && (
          <div className="mt-20">
            <ProjectScreenshots title="Screenshots" status={status} screenshots={screenshots} />
          </div>
        )}

        <div className="mt-20 grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <aside>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Built with</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span key={item} className="rounded bg-surface px-2.5 py-1 text-sm text-body">
                  {item}
                </span>
              ))}
            </div>
          </aside>

          <div className="space-y-14">
            <CaseBlock label="The problem" text={problem} />
            <CaseBlock label="What I built" text={system} />
            <CaseBlock label="Key decisions" items={decisions} />
            {progress && <ProgressBlock label="Where it stands" groups={progress} />}
            <CaseBlock label={"Outcome"} text={outcome} />
          </div>
        </div>
      </div>
    </main>
  );
}

function CaseBlock({ label, text, items }) {
  return (
    <section className="border-t border-line pt-7">
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">{label}</h2>
      {text && <p className="mt-4 max-w-3xl text-base leading-8 text-body">{text}</p>}
      {items && (
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-7 text-body">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ProgressBlock({ label, groups }) {
  return (
    <section className="border-t border-line pt-7">
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">{label}</h2>
      <div className="mt-6 space-y-8">
        {groups.map((group) => (
          <div key={group.state}>
            <p className="text-base font-semibold text-navy">{group.state}</p>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-7 text-body">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
