import SectionLabel from "@/components/layout/SectionLabel";

const groups = [
  ["Software", ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express"]],
  ["Data & automation", ["Python", "pandas", "FastAPI", "pdfplumber", "openpyxl", "MongoDB"]],
  ["Audit & finance", ["Transaction analysis", "Balance validation", "Validation controls", "Exception review", "Reporting"]],
  ["Delivery", ["Git & GitHub", "REST APIs", "Vercel", "Render"]],
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
      <SectionLabel>Skills</SectionLabel>
      <h2 className="max-w-2xl font-serif text-4xl font-semibold text-navy">
        Software, data and audit, in one person.
      </h2>

      <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {groups.map(([title, items]) => (
          <div key={title} className="border-t border-line pt-5">
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-body">{items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
