import SectionLabel from "@/components/layout/SectionLabel";
import ProjectCard from "@/components/projects/ProjectCard";

const metamorphosisUrl = process.env.NEXT_PUBLIC_METAMORPHOSIS_URL;

const projects = [
  {
    number: "01",
    kicker: "Main project · Audit & documents",
    title: "Metamorphosis",
    tagline: "From bank statement to finished working paper.",
    summary:
      "Reads Nigerian bank statements, even scanned ones, checks every figure against the bank’s own balances and lays out the audit working paper in the firm’s own format. Free PDF tools are built in.",
    status: "Active development",
    stack: ["Next.js", "FastAPI", "Python", "pdfplumber", "pandas"],
    image: "/projects/metamorphosis/front-page.png",
    imageAlt: "Metamorphosis front page: from bank statement to finished working paper",
    caseStudyHref: "/work/metamorphosis",
    links: [
      { label: "View case study", href: "/work/metamorphosis" },
      metamorphosisUrl
        ? { label: "Open Metamorphosis", href: metamorphosisUrl, external: true }
        : { label: "Ask for a walkthrough", href: "#contact" },
    ],
  },
  {
    number: "02",
    kicker: "Python · Audit automation",
    title: "Financial Data Automation",
    tagline: "From raw bank statements to validated workbooks.",
    summary:
      "Python workflows that extract, classify and validate bank-statement transactions and produce Excel workbooks for review. Used in day-to-day audit work and being integrated into Metamorphosis.",
    status: "In daily use at work",
    stack: ["Python", "pandas", "pdfplumber", "PyMuPDF", "openpyxl"],
    pipeline: [
      "PDF statement input",
      "Extraction",
      "Structure and normalization",
      "Classification",
      "Balance validation and exceptions",
      "Excel report",
    ],
    caseStudyHref: "/work/financial-data-automation",
    links: [{ label: "View case study", href: "/work/financial-data-automation" }],
  },
  {
    number: "03",
    kicker: "Full-stack · Scouting",
    title: "Football Talent",
    tagline: "A scouting platform for player discovery.",
    summary:
      "JWT login, player records only the creating scout can edit, search by position, rating and club, scouting assessments, and video upload with preview.",
    status: "Working application",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/projects/football-talent/dashboard.png",
    imageAlt: "Football Talent scouting dashboard",
    caseStudyHref: "/work/football-talent",
    links: [
      { label: "View case study", href: "/work/football-talent" },
      {
        label: "View application",
        href: "https://football-talent-app.vercel.app/login",
        external: true,
      },
      {
        label: "View source",
        href: "https://github.com/dammykenny/football-talent-app",
        external: true,
      },
    ],
  },
  {
    number: "04",
    kicker: "React · Sports data",
    title: "My Sports App",
    tagline: "Search players and explore their careers.",
    summary:
      "A React app that searches players through TheSportsDB and shows teams, contract history, former teams and recent results.",
    status: "Working prototype",
    stack: ["React", "React Router", "Tailwind CSS", "TheSportsDB"],
    image: "/projects/my-sports/search-results.png",
    imageAlt: "My Sports App search results",
    caseStudyHref: "/work/my-sports",
    links: [
      { label: "View case study", href: "/work/my-sports" },
      {
        label: "View application",
        href: "https://dammykenny.github.io/my-sports-app/",
        external: true,
      },
      {
        label: "View source",
        href: "https://github.com/dammykenny/my-sports-app",
        external: true,
      },
    ],
  },
];

export default function Work() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
      <SectionLabel>Projects</SectionLabel>
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="max-w-2xl font-serif text-4xl font-semibold text-navy">
          Practical tools built around real problems.
        </h2>
        <p className="max-w-md text-[15px] leading-7 text-body">
          Each project has a case study explaining what it does, how it is
          built and where it stands today.
        </p>
      </div>

      <ProjectCard {...featured} featured />

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
