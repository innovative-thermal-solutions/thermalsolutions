import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Accessibility",
  description:
    "Accessibility commitment, WCAG 2.2 Level AA, and AODA compliance for Innovative Thermal Solutions Inc.",
};

const SECTIONS = [
  { id: "our-commitment", label: "Our commitment" },
  { id: "website-standard", label: "Website standard" },
  { id: "feedback-and-formats", label: "Feedback and formats" },
];

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-[#141f22] pt-28 pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00747a] hover:text-[#141f22] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10">
          <aside className="hidden lg:block">
            <nav
              aria-label="Accessibility sections"
              className="sticky top-28 space-y-2 text-sm text-slate-600"
            >
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block hover:text-[#00747a] transition-colors py-0.5"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="bg-white border border-[#d8dedf] rounded-xl p-8 sm:p-10 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xs space-y-10">
            <header>
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
                LEGAL &amp; COMPLIANCE
              </p>
              <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22]">
                Accessibility at ITS
              </h1>
            </header>

            <section id="our-commitment" className="scroll-mt-28 space-y-3">
              <h2 className="text-2xl font-serif font-medium text-[#141f22]">Our commitment</h2>
              <p>
                ITS is committed to serving customers, visitors and employees with disabilities in a
                way that respects dignity and independence, and to meeting the requirements of the
                Accessibility for Ontarians with Disabilities Act, 2005 (AODA).
              </p>
              <p>Our accessibility policy is available on request in an accessible format.</p>
            </section>

            <section id="website-standard" className="scroll-mt-28 space-y-3">
              <h2 className="text-2xl font-serif font-medium text-[#141f22]">Website standard</h2>
              <p>
                This website is designed to conform to the Web Content Accessibility Guidelines
                (WCAG) 2.2 Level AA. Videos that play automatically can be paused, and the site
                follows your device&apos;s reduced-motion setting.
              </p>
              <p>
                If any part of the site or a document is hard to use, ask us and we will send an
                accessible version.
              </p>
            </section>

            <section id="feedback-and-formats" className="scroll-mt-28 space-y-3">
              <h2 className="text-2xl font-serif font-medium text-[#141f22]">
                Feedback and accessible formats
              </h2>
              <p>
                Tell us about any barrier or ask for information in another format (for example
                large print or plain text) by email at{" "}
                <a
                  href="mailto:Engineering@itscooling.com"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  Engineering@itscooling.com
                </a>
                , by phone at{" "}
                <a
                  href="tel:+15197634454"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  +1 (519) 763-4454
                </a>
                , in writing to our Guelph address, or in person. We will reply within 10 business
                days and provide accessible formats in a timely way at no extra cost.
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
