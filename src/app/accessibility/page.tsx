import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Accessibility | Innovative Thermal Solutions",
  description:
    "Accessibility commitment, WCAG 2.1 AA, and AODA compliance for Innovative Thermal Solutions Inc.",
};

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-[#141f22] pt-28 pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00747a] hover:text-[#141f22] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
          LEGAL &amp; COMPLIANCE
        </p>
        <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] mb-4">
          Accessibility Statement
        </h1>
        <p className="text-xs font-mono text-slate-500 mb-10">
          Last Updated: December 2026 · Innovative Thermal Solutions Inc. (Guelph, Ontario, Canada)
        </p>

        <div className="space-y-8 bg-white border border-[#d8dedf] rounded-xl p-8 sm:p-10 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xs">
          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              1. Our Commitment
            </h2>
            <p>
              Innovative Thermal Solutions Inc. is committed to ensuring digital accessibility for
              people with disabilities, in alignment with the Web Content Accessibility Guidelines
              (WCAG) 2.1 Level AA and the Accessibility for Ontarians with Disabilities Act (AODA).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              2. Accessibility Measures
            </h2>
            <p>
              We strive to maintain clear semantic structure, keyboard navigability, readable
              typography and contrast, and descriptive alternative text across our engineering and
              product documentation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              3. Feedback &amp; Assistance
            </h2>
            <p>
              If you experience any difficulty accessing content or require technical datasheets in
              an alternative format, please contact our team at{" "}
              <a
                href="mailto:Engineering@itscooling.com"
                className="text-[#00747a] underline hover:text-[#141f22]"
              >
                Engineering@itscooling.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+15197634454"
                className="text-[#00747a] underline hover:text-[#141f22]"
              >
                +1 (519) 763-4454
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
