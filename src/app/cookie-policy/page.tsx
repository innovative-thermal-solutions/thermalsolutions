import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OpenCookieSettingsButton } from "@/components/common/OpenCookieSettingsButton";

export const metadata = {
  title: "Cookie Policy",
  description:
    "Cookie policy and consent choices for Innovative Thermal Solutions Inc. (ITS Cooling).",
};

const SECTIONS = [
  { id: "categories", label: "Categories" },
  { id: "your-choices", label: "Your choices" },
];

export default function CookiePolicyPage() {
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
              aria-label="Cookie policy sections"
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
              <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] mb-4">
                Cookie policy
              </h1>
              <p>
                Cookies are small files a website stores in your browser. We keep them to a minimum,
                and everything that is not strictly necessary is off until you switch it on.
              </p>
            </header>

            <section id="categories" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-4">
                Categories we use
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#d8dedf] text-[#141f22]">
                      <th className="py-2.5 pr-4 font-semibold">Category</th>
                      <th className="py-2.5 pr-4 font-semibold">What it does</th>
                      <th className="py-2.5 pr-4 font-semibold">Examples</th>
                      <th className="py-2.5 font-semibold">Default</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1f2]">
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#141f22]">Strictly necessary</td>
                      <td className="py-3 pr-4">
                        Remembers your cookie choice, protects forms from spam and keeps the site
                        secure
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs">its_consent (12 months)</td>
                      <td className="py-3">Always on</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#141f22]">Analytics</td>
                      <td className="py-3 pr-4">
                        Counts visits and shows which pages help engineers, using aggregated data
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs">
                        Google Analytics 4: _ga, _ga_&lt;ID&gt;
                      </td>
                      <td className="py-3">Off</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="your-choices" className="scroll-mt-28 space-y-4">
              <h2 className="text-2xl font-serif font-medium text-[#141f22]">Your choices</h2>
              <p>
                We also count visits with Vercel Web Analytics, which sets no cookies and so
                isn&apos;t listed in the table. Google Analytics data is kept for 14 months, then
                deleted automatically. Google explains how it handles this data on its{" "}
                <a
                  href="https://support.google.com/analytics/answer/7667196"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  Analytics data retention
                </a>{" "}
                page and its{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00747a] underline hover:text-[#141f22]"
                >
                  partner sites
                </a>{" "}
                page.
              </p>
              <p>
                Use the button below or the &ldquo;Cookie settings&rdquo; link in every page
                footer. Turning a category off stops new cookies from it; you can also delete
                existing cookies in your browser settings.
              </p>
              <div className="pt-2">
                <OpenCookieSettingsButton />
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
