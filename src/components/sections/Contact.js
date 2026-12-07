import { ArrowUpRight, Download, Mail } from "lucide-react";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayoolaoluwadamilola" },
  { label: "GitHub", href: "https://github.com/dammykenny" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d9b97f]">
          Contact
        </p>
        <h2 className="max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
          Let&apos;s build something meaningful.
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">
          I&apos;m open to roles in audit, finance and software engineering,
          and to conversations about automating audit work.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:dammykenny97@gmail.com"
            className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-navy transition hover:bg-white/90"
          >
            <Mail size={16} aria-hidden="true" />
            dammykenny97@gmail.com
          </a>
          <a
            href="/Damilola-Ayoola-CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-medium text-white transition hover:border-white"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/30 px-5 py-3 text-sm font-medium text-white transition hover:border-white"
            >
              {link.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/65 sm:flex-row">
          <span>© {new Date().getFullYear()} Damilola Ayoola · Lagos, Nigeria</span>
          <span>Photos by Pelumi Daniel</span>
        </div>
      </div>
    </section>
  );
}
