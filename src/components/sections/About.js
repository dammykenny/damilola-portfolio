import Image from "next/image";
import SectionLabel from "@/components/layout/SectionLabel";

const experience = [
  {
    role: "Junior Auditor",
    place: "Oshin Kehinde Gbade & Co.",
    period: "2025 – present",
    points: [
      "Financial data analysis, transaction verification and audit fieldwork.",
      "Wrote Python scripts that read bank statements and produce validated Excel workbooks, now used in day-to-day audit work.",
    ],
  },
  {
    role: "Programming Instructor",
    place: "NYSC (National Youth Service Corps)",
    period: "Feb 2024 – Feb 2025",
    points: ["Taught programming and web development to 40+ students."],
  },
  {
    role: "B.Sc. Mathematics",
    place: "University of Ilorin",
    period: "2018 – 2023",
    points: [],
  },
];

export default function About() {
  return (
    <section id="experience" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <SectionLabel>About me</SectionLabel>
          <h2 className="font-serif text-4xl font-semibold text-navy">
            Hi, I&apos;m Damilola.
          </h2>
          <p className="mt-5 text-lg leading-8 text-foreground">
            Mathematics taught me to see structure. Audit taught me to question
            data. Software engineering taught me to build systems around both.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-body">
            Auditing showed me how much time goes into processing financial
            information by hand. That pulled me toward software, and toward
            automating the repetitive parts. In the long term I want to grow
            into quantitative engineering, where software, data, mathematics
            and finance meet.
          </p>

          <div className="relative mt-8 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl bg-line">
            <Image
              src="/damilola-about.jpg"
              alt="Damilola Ayoola adjusting his tie"
              fill
              sizes="(min-width: 1024px) 20rem, 80vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionLabel>Experience &amp; education</SectionLabel>
          <ol className="relative mt-6 space-y-10 border-l-2 border-line pl-8">
            {experience.map((item) => (
              <li key={item.role} className="relative">
                <span
                  className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-surface bg-navy"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-gold">{item.period}</p>
                <h3 className="mt-1 text-xl font-semibold text-navy">{item.role}</h3>
                <p className="text-[15px] text-body">{item.place}</p>
                {item.points.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-body">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
