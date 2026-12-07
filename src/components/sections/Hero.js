import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="bg-surface pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} aria-hidden="true" />
            Lagos, Nigeria · Open to remote roles
          </p>

          <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] tracking-[-0.02em] text-navy sm:text-6xl">
            Damilola Ayoola
          </h1>

          <p className="mt-4 text-xl font-medium text-foreground sm:text-2xl">
            Auditor and software engineer.
          </p>

          <p className="mt-5 max-w-xl text-lg leading-8 text-body">
            I build tools that automate audit and finance work. With a degree in
            Mathematics and day-to-day experience as an auditor, I turn slow,
            repetitive processes like reading bank statements and checking
            transactions into software that does it accurately and fast.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/Damilola-Ayoola-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-navy-deep"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-navy/25 bg-white px-5 py-3 text-sm font-medium text-navy transition hover:border-navy"
            >
              <Mail size={16} aria-hidden="true" />
              Contact me
            </a>
            <a
              href="#work"
              className="inline-flex items-center px-2 py-3 text-sm font-medium text-navy underline-offset-4 hover:underline"
            >
              See my projects ↓
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
            {[
              ["Now", "Junior Auditor"],
              ["Studied", "B.Sc. Mathematics"],
              ["Building", "Metamorphosis"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs uppercase tracking-[0.12em] text-muted">{label}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-line shadow-[0_24px_60px_-20px_rgba(15,42,74,0.35)]">
            <Image
              src="/damilola-hero.jpg"
              alt="Damilola Ayoola in a navy suit"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
