"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
  Mail,
  Cpu,
  Layers,
  Flame,
  Wind,
  Activity,
  Droplets,
  Factory,
  Users,
  Building2,
  Calendar,
  Briefcase,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPANY_INFO } from "@/data/companyContent";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const technologiesMenu = [
    {
      name: "Friction Stir Welding",
      href: "/capabilities/friction-stir-welding",
      desc: "Hermetic solid-state joints without filler metals",
      icon: Factory,
    },
    {
      name: "Skiving Technology",
      href: "/technologies/skiving",
      desc: "High-density copper & aluminum fins cut from a solid base",
      icon: Layers,
    },
    {
      name: "Thermal Engineering & CFD",
      href: "/technologies/thermal-engineering",
      desc: "Finite-element flow simulation & topology design",
      icon: Activity,
    },
  ];

  const productsMenu = [
    {
      name: "Liquid Cold Plates",
      href: "/products/cold-plates",
      desc: "Machined fin, pressed-tube & vacuum brazed",
      icon: Droplets,
    },
    {
      name: "Air-Cooled Heat Sinks",
      href: "/products/heat-sinks",
      desc: "High aspect-ratio bonded & skived arrays",
      icon: Wind,
    },
    {
      name: "Busbars & Power Interconnects",
      href: "/products/busbar",
      desc: "Laminated low-inductance bus conductors",
      icon: Cpu,
    },
  ];

  const aboutMenu = [
    {
      name: "About ITS Cooling",
      href: "/about",
      desc: "Our story, Canadian facility, & single-source partner vision",
      icon: Building2,
    },
    {
      name: "ITS Team",
      href: "/about/our-design-manufacturing-experts-engineers-team",
      desc: "Meet our leadership, design & manufacturing engineering experts",
      icon: Users,
    },
    {
      name: "Quality",
      href: "/quality",
      desc: "Quality assurance, certifications & inspection standards",
      icon: ShieldCheck,
    },
    {
      name: "Careers & Openings",
      href: "/careers",
      desc: "Join our Guelph engineering, machining & operations team",
      icon: Briefcase,
    },
  ];

  const mainLinks = [
    { name: "Events & Trade Shows", href: "/events" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "News", href: "/news" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ease-in-out ${
        scrolled ? "xl:pt-3 xl:pointer-events-none" : ""
      }`}
    >
      {/* Main Reference Themed Navigation Bar */}
      <nav
        className={`pointer-events-auto transition-all duration-300 ease-in-out text-[#e9f0ef] ${
          scrolled
            ? "w-full py-2.5 sm:py-3 bg-[#0f1719]/95 backdrop-blur-xl border-b border-[#ffffff19] shadow-md xl:w-fit xl:max-w-full xl:mx-auto xl:pl-5 xl:pr-2.5 xl:py-1.5 xl:h-auto xl:min-h-0 xl:rounded-lg xl:border xl:border-[#ffffff22] xl:shadow-xl"
            : "w-full bg-[#0f1719] py-3.5 sm:py-4 border-b border-[#ffffff16]"
        }`}
      >
        <div
          className={`mx-auto flex items-center transition-all duration-300 ease-in-out ${
            scrolled
              ? "max-w-[1450px] px-6 lg:px-10 justify-between gap-4 xl:max-w-none xl:px-0 xl:py-0 xl:h-auto xl:min-h-0 xl:justify-center xl:gap-0"
              : "max-w-[1450px] px-6 lg:px-10 justify-between gap-4"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className={`flex items-center group shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${
              scrolled
                ? "gap-3.5 py-0.5 xl:w-0 xl:h-0 xl:max-w-0 xl:max-h-0 xl:opacity-0 xl:pointer-events-none xl:py-0 xl:gap-0"
                : "gap-3.5 py-0.5 xl:max-w-[420px] xl:opacity-100"
            }`}
          >
            <Image
              src="/images/logo/its-logo-navbar.svg"
              alt="Innovative Thermal Solutions - ITS Cooling Logo"
              width={400}
              height={120}
              priority
              className={`object-contain transition-all duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] ${
                scrolled ? "h-20 sm:h-24 lg:h-28 xl:h-0 xl:w-0" : "h-20 sm:h-24 lg:h-28 w-auto"
              }`}
            />
          </Link>

          {/* Desktop Nav Links & Interactive Dropdowns */}
          <div
            className={`hidden lg:flex items-center text-[13px] xl:text-[15px] font-sans transition-all duration-300 ease-in-out ${
              scrolled ? "gap-5 2xl:gap-6" : "gap-7 2xl:gap-9"
            }`}
          >
            {/* Home Link */}
            <Link
              href="/"
              className={`text-[15px] font-semibold transition-colors py-2 ${
                pathname === "/"
                  ? "text-teal-300"
                  : "text-[#e2ece9] hover:text-white"
              }`}
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/products"
                className={`flex items-center gap-1.5 text-[15px] font-semibold transition-colors py-2 ${
                  pathname.startsWith("/products") ? "text-white" : "text-white/90 hover:text-white"
                }`}
              >
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/70 group-hover:text-white" />
              </Link>

              <AnimatePresence>
                {activeDropdown === "products" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 w-80 p-3 bg-[#182427] border border-[#ffffff22] rounded-lg shadow-xl z-50 text-[#e9f0ef]"
                  >
                    <div className="space-y-1">
                      {productsMenu.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-md hover:bg-[#1f2e32] transition-colors group"
                          >
                            <div className="p-2 rounded bg-[#0f1719] text-[#00747a] group-hover:bg-[#00747a] group-hover:text-[#0f1719] transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white group-hover:text-[#00747a] transition-colors">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-[#9da8a9] leading-tight">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Product Gallery Link */}
            <Link
              href="/portfolio"
              className={`text-[15px] font-semibold whitespace-nowrap transition-colors relative py-1 ${
                pathname.startsWith("/portfolio") ? "text-white" : "text-white/90 hover:text-white"
              }`}
            >
              Product Gallery
              {pathname.startsWith("/portfolio") && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00747a]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>

            {/* Capabilities Link */}
            <Link
              href="/capabilities"
              className={`text-[15px] font-semibold transition-colors relative py-1 ${
                pathname.startsWith("/capabilities") ? "text-white" : "text-white/90 hover:text-white"
              }`}
            >
              Capabilities
              {pathname.startsWith("/capabilities") && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00747a]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>

            {/* Technologies Dropdown (Moved after Capabilities) */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("technologies")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/technologies"
                className={`flex items-center gap-1.5 text-[15px] font-semibold transition-colors py-2 ${
                  pathname.startsWith("/technologies") ? "text-white" : "text-white/90 hover:text-white"
                }`}
              >
                <span>Technologies</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/70" />
              </Link>

              <AnimatePresence>
                {activeDropdown === "technologies" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 w-80 p-3 bg-[#182427] border border-[#ffffff22] rounded-lg shadow-xl z-50 text-[#e9f0ef]"
                  >
                    <div className="space-y-1">
                      {technologiesMenu.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-md hover:bg-[#1f2e32] transition-colors group"
                          >
                            <div className="p-2 rounded bg-[#0f1719] text-[#00747a] group-hover:bg-[#00747a] group-hover:text-[#0f1719] transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white group-hover:text-[#00747a] transition-colors">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-[#9da8a9] leading-tight">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Remaining Main Links: Events & Trade Shows, Case Studies, Contact Us */}
            {mainLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[15px] font-semibold whitespace-nowrap transition-colors relative py-1 ${
                    isActive ? "text-white" : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00747a]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* About Dropdown (with ITS Team) */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/about"
                className={`flex items-center gap-1.5 text-[15px] font-semibold transition-colors py-2 ${
                  pathname.startsWith("/about") ? "text-white" : "text-white/90 hover:text-white"
                }`}
              >
                <span>About</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/70" />
              </Link>

              <AnimatePresence>
                {activeDropdown === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 w-80 p-3 bg-[#182427] border border-[#ffffff22] rounded-lg shadow-xl z-50 text-[#e9f0ef]"
                  >
                    <div className="space-y-1">
                      {aboutMenu.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-md hover:bg-[#1f2e32] transition-colors group"
                          >
                            <div className="p-2 rounded bg-[#0f1719] text-[#00747a] group-hover:bg-[#00747a] group-hover:text-[#0f1719] transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white group-hover:text-[#00747a] transition-colors">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-[#9da8a9] leading-tight">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Right CTA matching .btn of reference */}
          <div
            className={`hidden lg:flex items-center gap-4 shrink-0 transition-all duration-300 ease-in-out ${
              scrolled ? "xl:ml-5" : ""
            }`}
          >
            <a
              href="mailto:Engineering@itscooling.com?subject=Engineering%20Inquiry%20-%20ITS%20Cooling"
              className={`inline-flex items-center justify-between gap-2.5 bg-[#00747a] hover:bg-[#005d62] text-white text-[15px] font-semibold tracking-normal rounded-[3px] transition-all transform hover:-translate-y-0.5 shadow-sm ${
                scrolled ? "px-6 py-3 xl:px-4 xl:py-2" : "px-6 py-3"
              }`}
            >
              <span>Email Engineer</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#cfdbd8] hover:text-[#00747a] transition-colors cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0d1618] border-b border-white/15 px-6 py-8 overflow-y-auto max-h-[85vh] shadow-2xl text-white"
          >
            <div className="flex flex-col space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#00747a] font-bold">
                Navigation
              </span>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-bold transition-colors ${
                  pathname === "/" ? "text-teal-300" : "text-white hover:text-teal-300"
                }`}
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-white hover:text-teal-300 transition-colors"
              >
                Products
              </Link>
              <div className="pl-4 space-y-2.5 border-l border-white/15">
                {productsMenu.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-[#c4d1cf] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link
                href="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-white hover:text-teal-300 transition-colors pt-1"
              >
                Product Gallery
              </Link>

              <Link
                href="/capabilities"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-white hover:text-teal-300 transition-colors pt-1"
              >
                Capabilities
              </Link>

              <Link
                href="/technologies"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-white hover:text-teal-300 transition-colors pt-1"
              >
                Technologies
              </Link>
              <div className="pl-4 space-y-2.5 border-l border-white/15">
                {technologiesMenu.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-[#c4d1cf] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {mainLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-bold text-white hover:text-teal-300 transition-colors pt-1"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-white hover:text-teal-300 transition-colors pt-1"
              >
                About
              </Link>
              <div className="pl-4 space-y-2.5 border-l border-white/15">
                {aboutMenu.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm text-[#c4d1cf] hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="pt-6 border-t border-white/15">
                <a
                  href="mailto:Engineering@itscooling.com?subject=Engineering%20Inquiry%20-%20ITS%20Cooling"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#00747a] hover:bg-[#008f96] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-md transition-colors"
                >
                  <span>Email Engineer</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
