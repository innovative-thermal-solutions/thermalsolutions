import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Innovative Thermal Solutions",
  description:
    "Privacy Policy, GDPR, PIPEDA, and CASL compliance information for Innovative Thermal Solutions Inc.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-slate-500 mb-10">
          Last Updated: December 2026 · Innovative Thermal Solutions Inc. (Guelph, Ontario, Canada)
        </p>

        <div className="space-y-8 bg-white border border-[#d8dedf] rounded-xl p-8 sm:p-10 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xs">
          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you submit an engineering inquiry, request a quote, apply for a career opportunity,
              or contact us through our website, we collect the information you voluntarily provide,
              such as your name, company name, email address, phone number, and project specifications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              2. Cookies &amp; Essential Storage (GDPR Compliance)
            </h2>
            <p>
              We use essential browser storage and cookies required for core site functionality and
              admin authentication. Non-essential analytics or preference cookies are only used if you
              explicitly choose <strong>Accept All</strong> on our cookie banner. You can change your
              preference at any time by clearing your browser storage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              3. Canada&apos;s Anti-Spam Legislation (CASL)
            </h2>
            <p>
              In accordance with CASL, Innovative Thermal Solutions Inc. only sends commercial
              electronic messages, product updates, or newsletters when you have provided express
              opt-in consent. Every communication includes clear identification and a one-click
              unsubscribe mechanism.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-medium text-[#141f22] mb-3">
              4. Your Rights (EU GDPR &amp; Canadian PIPEDA)
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal
              data held by us. To exercise these rights, please contact us at{" "}
              <a
                href="mailto:Engineering@itscooling.com"
                className="text-[#00747a] underline hover:text-[#141f22]"
              >
                Engineering@itscooling.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
