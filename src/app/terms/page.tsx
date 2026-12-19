import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for Innovative Thermal Solutions Inc. (itscooling.com), including confidentiality, CAD uploads, intellectual property, and Ontario governing law.",
};

const SECTIONS = [
  { id: "using-this-site", label: "Use of the site" },
  { id: "technical-information", label: "Technical information" },
  { id: "what-you-send-us", label: "What you send us" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "downloads", label: "Downloads" },
  { id: "liability-and-law", label: "Liability and law" },
  { id: "changes-and-contact", label: "Changes and contact" },
];

export default function TermsPage() {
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
              aria-label="Terms of use sections"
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

          <article className="bg-white border border-[#d8dedf] rounded-xl p-8 sm:p-10 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xs space-y-8">
            <header>
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
                LEGAL &amp; COMPLIANCE
              </p>
              <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] mb-6">
                Terms of use
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#d8dedf] rounded-lg overflow-hidden text-sm">
                <div className="p-4 border-b sm:border-b-0 sm:border-r border-[#d8dedf]">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                    Operator
                  </p>
                  <p className="font-medium text-[#141f22]">Innovative Thermal Solutions Inc.</p>
                </div>
                <div className="p-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                    Effective
                  </p>
                  <p className="font-medium text-[#141f22]">December 2026</p>
                </div>
              </div>
            </header>

            <section id="using-this-site" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                1. Using this site
              </h2>
              <p>
                By using itscooling.com you agree to these terms. They do not replace any quotation,
                purchase order, NDA or supply agreement you sign with ITS; if there is a conflict,
                the signed document governs.
              </p>
            </section>

            <section id="technical-information" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                2. Technical information
              </h2>
              <p>
                Specifications, performance figures, case studies and guides on this site are
                general information. Actual performance depends on your application, operating
                conditions and final design. Confirm all values with ITS engineering in a written
                quotation before relying on them.
              </p>
            </section>

            <section id="what-you-send-us" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                3. Files and information you send us
              </h2>
              <p>
                We treat CAD files and project details sent through our forms as confidential
                business information and use them only to evaluate and quote your project. For
                export-controlled or classified technical data, <strong>do not upload it:</strong>{" "}
                contact us first so we can put an NDA and the right controls in place.
              </p>
            </section>

            <section id="intellectual-property" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                4. Intellectual property
              </h2>
              <p>
                Site content, photographs, drawings and the ITS name and logo belong to ITS or its
                licensors. Customer names and logos appear with permission and remain their
                owners&apos; trademarks. You may download materials we offer for your own evaluation
                of ITS products.
              </p>
            </section>

            <section id="downloads" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">5. Downloads</h2>
              <p>
                Technical papers, guides and datasheets we offer for download may be used to
                evaluate ITS products and services. Please don&apos;t republish, sell or change them
                without our written permission.
              </p>
            </section>

            <section id="liability-and-law" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                6. Liability, links and governing law
              </h2>
              <p>
                The site is provided &ldquo;as is&rdquo;. To the extent the law allows, ITS is not
                liable for indirect or consequential loss arising from use of the site. Links to
                other sites are for convenience; we are not responsible for their content. These
                terms are governed by the laws of Ontario and the federal laws of Canada that apply
                there.
              </p>
            </section>

            <section id="changes-and-contact" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                7. Changes and contact
              </h2>
              <p>
                We may update these terms from time to time. The date at the top shows the latest
                version, and continuing to use the site means you accept the current terms.
                Questions about these terms:{" "}
                <a
                  href="mailto:Engineering@itscooling.com"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  Engineering@itscooling.com
                </a>{" "}
                or{" "}
                <a
                  href="tel:+15197634454"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  +1 (519) 763-4454
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
