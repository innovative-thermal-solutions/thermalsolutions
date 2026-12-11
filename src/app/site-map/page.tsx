import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Site Map | Innovative Thermal Solutions",
  description:
    "Complete directory of all pages, products, technologies, capabilities, case studies, and resources at Innovative Thermal Solutions Inc.",
};

const SITEMAP_SECTIONS = [
  {
    title: "Products & Portfolio",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Product Portfolio", href: "/portfolio" },
      { label: "Liquid Cold Plates", href: "/products/cold-plates" },
      { label: "Machined Micro-Channel Cold Plates", href: "/products/liquid-cold-plates" },
      { label: "Air-Cooled Heat Sinks", href: "/products/heat-sinks" },
      { label: "Extruded & Skived Heat Sinks", href: "/products/air-cooled-heat-sinks" },
      { label: "Busbars & Interconnects", href: "/products/busbar" },
    ],
  },
  {
    title: "Technologies",
    links: [
      { label: "All Technologies", href: "/technologies" },
      { label: "Liquid Cooling", href: "/technologies/liquid-cooling" },
      { label: "Air Cooling", href: "/technologies/air-cooling" },
      { label: "Friction Stir Welding (FSW)", href: "/technologies/friction-stir-welding" },
      { label: "Skiving Technology", href: "/technologies/skiving" },
      { label: "Thermal Engineering & CFD", href: "/technologies/thermal-engineering" },
      { label: "CFD Thermal Simulation", href: "/thermal-simulation" },
    ],
  },
  {
    title: "Capabilities & Quality",
    links: [
      { label: "In-House Capabilities", href: "/capabilities" },
      { label: "Friction Stir Welding Facility", href: "/capabilities/friction-stir-welding" },
      { label: "Guelph Manufacturing Facility", href: "/facility" },
      { label: "Quality Management (ISO 9001:2015)", href: "/quality" },
      { label: "Engineering Resources", href: "/resources" },
    ],
  },
  {
    title: "Case Studies",
    links: [
      { label: "All Case Studies", href: "/case-studies" },
      { label: "Electric Bus Battery Cooling", href: "/case-studies/electric-bus" },
      { label: "Embedded Heat Pipe", href: "/case-studies/embedded-heat-pipe" },
      { label: "Power Supply Thermal Design", href: "/case-studies/power-supply" },
      { label: "Wireless Solid-State Amplifier", href: "/case-studies/wireless-amplifier" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: "About ITS Cooling", href: "/about" },
      { label: "Leadership & Engineering Team", href: "/about/our-design-manufacturing-experts-engineers-team" },
      { label: "News & LinkedIn Updates", href: "/news" },
      { label: "Events & Trade Shows", href: "/events" },
      { label: "Careers", href: "/careers" },
      { label: "Contact / Request a Quote", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

export default function SiteMapPage() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-[#141f22] pt-28 pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00747a] hover:text-[#141f22] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
          DIRECTORY
        </p>
        <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] mb-4">
          ITS Site Map
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mb-12">
          Browse all pages, thermal management technologies, product lines, case studies, and
          company resources across Innovative Thermal Solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 bg-white border border-[#d8dedf] rounded-2xl p-8 sm:p-10 shadow-xs">
          {SITEMAP_SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#00747a] font-bold pb-3 mb-4 border-b border-[#d8dedf]">
                {section.title}
              </h2>
              <ul className="space-y-2.5">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-700 hover:text-[#00747a] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
