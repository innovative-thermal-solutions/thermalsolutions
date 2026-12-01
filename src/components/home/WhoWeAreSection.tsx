"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CMSHomePageContent } from "@/lib/cms/types";

interface Props {
  content?: CMSHomePageContent["whoWeAre"];
}

export function WhoWeAreSection({ content: _content }: Props) {
  return (
    <section
      id="who-we-are"
      className="relative w-full bg-[#12333b] text-white border-b border-[#1b4651] overflow-hidden"
    >
      {/* Subtle engineering grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,116,122,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,116,122,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial teal glow on the right */}
      <div className="absolute right-[8%] top-[18%] w-[520px] h-[520px] bg-[#00747a]/20 rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative dashed blueprint channel accents on the right */}
      <div className="hidden lg:block absolute right-0 top-10 w-[44%] h-[420px] pointer-events-none opacity-35">
        <div className="w-full h-24 border-2 border-dashed border-[#54c4cb]/25 rounded-l-lg mb-14" />
        <div className="w-full h-28 border-2 border-dashed border-[#54c4cb]/25 rounded-l-lg mb-16" />
        <div className="w-[105%] -ml-[5%] h-14 border-t-2 border-dashed border-[#54c4cb]/25" />
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-16 lg:pt-28 lg:pb-20 relative z-10">
        {/* Kicker */}
        <div className="flex items-center gap-3 mb-7">
          <span className="w-2 h-2 bg-[#00747a]" />
          <p className="text-[11px] font-mono tracking-[0.22em] text-slate-400 uppercase font-semibold">
            02 · WHO WE ARE
          </p>
        </div>

        {/* Display Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight leading-[1.06] mb-12 max-w-4xl">
          <span className="block text-white">Thermal engineers.</span>
          <span className="block text-white">Precision manufacturers.</span>
          <span className="block text-[#54c4cb]">Your trusted partner.</span>
        </h2>

        {/* Description + CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Innovative Thermal Solutions is a turnkey engineering firm that designs and manufactures
            air-cooled heat sinks and liquid cold plates for power electronics, RF generators and
            battery packs — from concept to volume production.
          </p>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/capabilities"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#00747a] hover:bg-[#008c93] text-white text-xs font-mono font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <span>OUR IN-HOUSE CAPABILITIES</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 hover:border-[#54c4cb]/60 bg-white/[0.02] hover:bg-white/[0.05] text-white text-xs font-mono font-bold tracking-[0.14em] uppercase transition-colors"
            >
              <span>ABOUT ITS</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Stat Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-7 pr-6">
              <span className="block text-2xl sm:text-3xl font-bold text-white tracking-tight">
                75+
              </span>
              <span className="block mt-1.5 text-[11px] font-mono tracking-[0.14em] text-slate-400 uppercase">
                YEARS COMBINED EXPERIENCE
              </span>
            </div>

            <div className="py-7 lg:px-8">
              <span className="block text-2xl sm:text-3xl font-bold text-white tracking-tight">
                5-axis
              </span>
              <span className="block mt-1.5 text-[11px] font-mono tracking-[0.14em] text-slate-400 uppercase">
                PRECISION CNC, IN-HOUSE
              </span>
            </div>

            <div className="py-7 lg:px-8">
              <span className="block text-2xl sm:text-3xl font-bold text-white tracking-tight">
                FSW
              </span>
              <span className="block mt-1.5 text-[11px] font-mono tracking-[0.14em] text-slate-400 uppercase">
                PRODUCTION-SCALE, LEAK-PROOF
              </span>
            </div>

            <div className="py-7 lg:pl-8">
              <span className="block text-2xl sm:text-3xl font-bold text-[#54c4cb] tracking-tight">
                ISO
              </span>
              <span className="block mt-1.5 text-[11px] font-mono tracking-[0.14em] text-slate-400 uppercase">
                9001:2015 CERTIFIED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
