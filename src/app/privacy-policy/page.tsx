import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Innovative Thermal Solutions Inc. (ITS Cooling). PIPEDA, Quebec private-sector privacy law, CASL, and EU GDPR compliance.",
};

const SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-use-it", label: "How we use it" },
  { id: "cookies", label: "Cookies and analytics" },
  { id: "newsletter", label: "Newsletter" },
  { id: "who-we-share-with", label: "Who we share with" },
  { id: "outside-canada", label: "Outside Canada" },
  { id: "retention-and-security", label: "Retention and security" },
  { id: "your-rights", label: "Your rights" },
  { id: "quebec", label: "Quebec" },
  { id: "european-union", label: "European Union" },
  { id: "other-sites-changes", label: "Other sites, changes" },
  { id: "contact-us", label: "Contact us" },
];

export default function PrivacyPolicyPage() {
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
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Privacy policy sections"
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

          {/* Main Content */}
          <article className="bg-white border border-[#d8dedf] rounded-xl p-8 sm:p-10 text-sm sm:text-base text-slate-700 leading-relaxed shadow-xs space-y-10">
            <header id="introduction" className="scroll-mt-28">
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
                LEGAL &amp; COMPLIANCE
              </p>
              <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] mb-4">
                Privacy policy
              </h1>
              <p className="text-xs font-mono text-slate-500 mb-6">
                Last updated: <span className="font-semibold text-[#141f22]">December 2026</span>
              </p>
              <div className="space-y-4">
                <p>
                  Innovative Thermal Solutions Inc. (&ldquo;ITS Cooling&rdquo;, &ldquo;we&rdquo;,
                  &ldquo;us&rdquo;) designs and manufactures thermal management products in Guelph,
                  Ontario. This policy explains what personal information we collect through
                  itscooling.com, our newsletter and our day-to-day business with customers and
                  suppliers, why we collect it, and the choices you have.
                </p>
                <p>
                  We&apos;re responsible for the personal information we control, and our Privacy
                  Officer is accountable for how we handle it (see &ldquo;Contact us&rdquo;). We
                  follow Canada&apos;s Personal Information Protection and Electronic Documents Act
                  (PIPEDA) and, where they apply, Quebec&apos;s private-sector privacy law and the
                  EU General Data Protection Regulation (GDPR).
                </p>
                <p>
                  Most of the people we deal with are business contacts. We apply this policy to
                  their information too.
                </p>
              </div>
            </header>

            <section id="information-we-collect" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Information we collect
              </h2>
              <p className="mb-4">
                We collect only what we need to respond to you and do business with you.
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-4">
                <li>
                  <strong>Contact and quote requests:</strong> your name, company, job title, email,
                  phone number, address and the details of your request. Drawings and technical files
                  you send with a request are treated as confidential business information.
                </li>
                <li>
                  <strong>Newsletter sign-ups (if you subscribe):</strong> your name, email address
                  and the date you subscribed.
                </li>
                <li>
                  <strong>Customers and suppliers:</strong> contact details for the people we work
                  with, plus quote, order, shipping and invoice records.
                </li>
                <li>
                  <strong>Job applicants:</strong> the information in your application, such as your
                  r&eacute;sum&eacute;, cover letter and references. We do not use artificial
                  intelligence to screen, assess or select applicants.
                </li>
                <li>
                  <strong>Website use:</strong> your IP address, browser and device type, the pages
                  you visit, how you found our site and your approximate location (city or country).
                  We count visits for everyone with a cookie-free tool; more detailed analytics are
                  collected only if you accept analytics cookies. See &ldquo;Cookies and
                  analytics.&rdquo;
                </li>
              </ul>
              <p>
                We don&apos;t take payments on our website and don&apos;t collect payment card
                information through it. Our site isn&apos;t directed at children, and we don&apos;t
                knowingly collect their information.
              </p>
            </section>

            <section id="how-we-use-it" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                How we use your information
              </h2>
              <p className="mb-3">We use personal information only to:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Answer your questions and requests for quotes</li>
                <li>Prepare quotes, process orders, ship products and send invoices</li>
                <li>Provide engineering and quality support for the products we make for you</li>
                <li>Send our newsletter and product updates to people who&apos;ve subscribed</li>
                <li>Review job applications</li>
                <li>Understand how visitors use our website so we can improve it</li>
                <li>Keep our website and systems secure and prevent fraud</li>
                <li>
                  Meet our legal, tax, accounting, customs, trade-compliance and quality-system (ISO
                  9001) obligations
                </li>
              </ul>
              <p>
                If we want to use your information for any other purpose, we&apos;ll ask for your
                consent first, unless the law allows or requires the use.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Cookies and analytics
              </h2>
              <p className="mb-3">
                Our website uses a small number of cookies and similar technologies.
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-4">
                <li>
                  <strong>Essential cookies</strong> keep the site working and secure and remember
                  your cookie choice. They can&apos;t be switched off.
                </li>
                <li>
                  <strong>Analytics cookies</strong> show us which pages people visit and how they
                  find us. We use Google Analytics, provided by Google LLC, which collects your IP
                  address, device and browsing details. The information is linked to a random
                  identifier, not to your name. We look at it in aggregate and don&apos;t use it to
                  identify you. We&apos;ve set Google Analytics to delete this data automatically
                  after 14 months.
                </li>
              </ul>
              <p className="mb-3">
                <strong>Cookie-free visit statistics:</strong> we also use Vercel Web Analytics,
                provided by our website host, Vercel Inc. It counts page views, referring sites,
                country, device and browser type without using cookies. Instead of a cookie it uses
                an anonymous code created from your visit, which is reset every 24 hours, so it
                can&apos;t follow you across days or other websites. We see only totals.
              </p>
              <p>
                We don&apos;t use advertising or retargeting cookies. See our{" "}
                <Link href="/cookie-policy" className="text-[#00747a] underline hover:text-[#141f22]">
                  Cookie policy
                </Link>{" "}
                for full details and to change your choices at any time.
              </p>
            </section>

            <section id="newsletter" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">Newsletter</h2>
              <div className="space-y-3">
                <p>
                  We send newsletters and product updates only when you have opted in as a
                  subscriber, or to people whom Canada&apos;s Anti-Spam Legislation (CASL) otherwise
                  allows us to email, such as current customers.
                </p>
                <p>
                  Every email has an unsubscribe link. You can also unsubscribe by emailing our
                  Privacy Officer, and we&apos;ll process your request within 10 business days. Our
                  email platform may record whether you open our emails and which links you click,
                  so we can see what&apos;s useful to readers.
                </p>
                <p>Unsubscribing from marketing won&apos;t stop emails about your quotes and orders.</p>
              </div>
            </section>

            <section id="who-we-share-with" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Who we share information with
              </h2>
              <p className="mb-3">
                We don&apos;t sell or rent personal information. We share it only with:
              </p>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>
                  <strong>Service providers</strong> that help us run our business, such as our
                  website host and cookie-free analytics provider (Vercel), our analytics provider
                  (Google), our email newsletter provider, our cloud software and IT providers, and
                  shipping carriers and customs brokers. They can use it only to provide services to
                  us and must protect it.
                </li>
                <li>
                  <strong>Our independent sales representatives</strong> for your region, so they
                  can follow up on your inquiry or support your account.
                </li>
                <li>
                  <strong>Professional advisors</strong>, such as our accountants, auditors,
                  quality-system registrar and lawyers, who are bound by confidentiality.
                </li>
                <li>
                  <strong>Authorities</strong>, when the law requires it, or when it&apos;s needed
                  to protect our rights, property or safety, or someone else&apos;s.
                </li>
                <li>
                  <strong>Parties to a business transaction</strong>, such as a financing, merger or
                  sale of all or part of our business, under confidentiality terms.
                </li>
              </ul>
            </section>

            <section id="outside-canada" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Storage and processing outside Canada
              </h2>
              <p>
                Some of our service providers and sales representatives store or handle information
                outside Canada (for example, in the United States or Europe). When information is in
                another country, it is subject to the laws of that country and may be accessible to
                courts, law enforcement and national security authorities there. We require
                appropriate safeguards from every service provider we use.
              </p>
            </section>

            <section id="retention-and-security" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-4">
                Retention and security
              </h2>
              <div className="overflow-x-auto mb-5">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#d8dedf] text-[#141f22]">
                      <th className="py-2.5 pr-4 font-semibold">Record type</th>
                      <th className="py-2.5 font-semibold">How long we keep it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1f2]">
                    <tr>
                      <td className="py-3 pr-4">Contact and quote requests that don&apos;t lead to business</td>
                      <td className="py-3">3 years after our last contact</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Customer and supplier records (quotes, orders, invoices)</td>
                      <td className="py-3">7 years after the last transaction</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Newsletter subscriptions</td>
                      <td className="py-3">Until you unsubscribe, plus a record of your consent and unsubscribe request</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Google Analytics data</td>
                      <td className="py-3">14 months</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Vercel visit statistics</td>
                      <td className="py-3">Anonymous totals only; the visit code is reset every 24 hours</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Job applications</td>
                      <td className="py-3">1 year after the position is filled</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                We protect personal information with safeguards that suit its sensitivity. These
                include limiting access to staff who need it, securing our systems and requiring
                confidentiality from service providers and sales representatives. No system is
                completely secure, but if a breach creates a real risk of significant harm to you,
                we&apos;ll notify you and the Privacy Commissioner of Canada as the law requires.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Your rights and choices
              </h2>
              <p className="mb-3">You can ask us to:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>
                  Tell you what personal information we hold about you, how we&apos;ve used it and
                  who we&apos;ve shared it with
                </li>
                <li>Correct information that&apos;s inaccurate or incomplete</li>
                <li>Withdraw your consent, for example to the newsletter or analytics cookies</li>
                <li>Delete your information, where we don&apos;t need to keep it for legal or contract reasons</li>
              </ul>
              <p className="mb-3">
                Our website has no account area, so please send your request by email to our
                Privacy Officer (see &ldquo;Contact us&rdquo;). We may need to confirm your identity
                first. We&apos;ll respond within 30 days, and we&apos;ll tell you if we need more
                time or can&apos;t fulfil your request, and why. Because analytics data is linked to
                a random identifier rather than your name, we usually can&apos;t find one
                person&apos;s analytics records; you can stop that collection at any time through
                Cookie settings.
              </p>
              <p>
                If you&apos;re not satisfied with our response, you can complain to the Office of the
                Privacy Commissioner of Canada.
              </p>
            </section>

            <section id="quebec" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Quebec residents
              </h2>
              <p>
                Quebec residents have additional rights under Quebec&apos;s private-sector privacy
                law. These include the right to receive the computerized personal information you
                gave us in a structured, commonly used format. You can also complain to the
                Commission d&apos;acc&egrave;s &agrave; l&apos;information du Qu&eacute;bec.
              </p>
            </section>

            <section id="european-union" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                People in the European Union
              </h2>
              <p className="mb-3">
                If you&apos;re in the EU and we collect your information, for example through our
                website, at a trade show or through our sales team in Germany, the GDPR gives you
                these rights:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-5">
                <li>Access, correct or erase your information</li>
                <li>
                  Restrict or object to how we use it, including objecting to direct marketing at
                  any time
                </li>
                <li>Receive your information in a portable format</li>
                <li>Complain to your local data protection authority</li>
              </ul>
              <p className="mb-3 font-medium text-[#141f22]">We rely on these legal bases:</p>
              <div className="overflow-x-auto mb-5">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#d8dedf] text-[#141f22]">
                      <th className="py-2.5 pr-4 font-semibold">Purpose</th>
                      <th className="py-2.5 font-semibold">Legal basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1f2]">
                    <tr>
                      <td className="py-3 pr-4">Quotes, orders and customer support</td>
                      <td className="py-3">Performing a contract, or steps you&apos;ve asked for before one</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Answering inquiries, business-to-business marketing and site security</td>
                      <td className="py-3">Our legitimate interests in running and growing our business</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Newsletter (where consent is required) and analytics cookies</td>
                      <td className="py-3">Your consent</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Tax, accounting and trade-compliance records</td>
                      <td className="py-3">Legal obligation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The European Commission recognizes Canada as giving adequate protection to personal
                information handled by businesses under PIPEDA, so we can bring your information to
                Canada without additional transfer agreements.
              </p>
            </section>

            <section id="other-sites-changes" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">
                Other websites and changes to this policy
              </h2>
              <div className="space-y-3">
                <p>
                  Our website links to other sites, such as LinkedIn and Facebook. Their privacy
                  practices are their own, and this policy doesn&apos;t cover them.
                </p>
                <p>
                  We&apos;ll update this policy when our practices change and show the new date at
                  the top. If we make a significant change, we&apos;ll let newsletter subscribers
                  know by email.
                </p>
              </div>
            </section>

            <section id="contact-us" className="scroll-mt-28">
              <h2 className="text-2xl font-serif font-medium text-[#141f22] mb-3">Contact us</h2>
              <p className="mb-4">
                For questions, requests or concerns about your personal information, contact our
                Privacy Officer:
              </p>
              <address className="not-italic space-y-1 text-slate-800">
                <p className="font-medium">Bijin Thankachan, Privacy Officer</p>
                <p>Innovative Thermal Solutions Inc.</p>
                <p>290 Southgate Drive, Unit #2</p>
                <p>Guelph, ON N1G 4P5, Canada</p>
                <p>
                  <a
                    href="mailto:Bijin.thankachan@itscooling.com"
                    className="text-[#00747a] underline hover:text-[#141f22]"
                  >
                    Bijin.thankachan@itscooling.com
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+15197634454"
                    className="text-[#00747a] underline hover:text-[#141f22]"
                  >
                    +1 (519) 763-4454
                  </a>
                </p>
              </address>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
