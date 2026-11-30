"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

const MILESTONES: MilestoneItem[] = [
  {
    year: "2020",
    title: "Company founded",
    description:
      "ITS Cooling began with a focus on thermal engineering for demanding applications.",
  },
  {
    year: "2021",
    title: "The first machine shop",
    description:
      "A 1,200 sq ft shop housed the first Haas VF-5 CNC mill and brought friction stir welding in-house.",
  },
  {
    year: "2022",
    title: "A second CNC mill",
    description:
      "ITS added a Haas VF-6 and moved into a 2,300 sq ft facility.",
  },
  {
    year: "2023",
    title: "First trade show",
    description:
      "The team exhibited at Michigan’s Thermal Management Expo for the first time.",
  },
  {
    year: "2024",
    title: "Room for larger builds",
    description:
      "A move to 6,000 sq ft gave engineering and production more room to grow.",
  },
  {
    year: "2025",
    title: "Five-axis machining",
    description:
      "Mazak and UMC-1000 equipment expanded the shop’s machining capabilities.",
  },
  {
    year: "2026",
    title: "A team of 27",
    description:
      "By 2026, 27 people worked at ITS Cooling’s 6,000 sq ft facility.",
  },
];

export function CompanyMilestones() {
  const trackRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackLeft = track.getBoundingClientRect().left;
    let bestIdx = 0;
    let bestDist = Infinity;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().left - trackLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    setActiveIndex(bestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateActiveFromScroll();
    track.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll);
    return () => {
      track.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, [updateActiveFromScroll]);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(MILESTONES.length - 1, index));
    const track = trackRef.current;
    const targetEl = itemRefs.current[clamped];
    if (!track || !targetEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollTo({
      left:
        track.scrollLeft +
        targetEl.getBoundingClientRect().left -
        track.getBoundingClientRect().left,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  };

  return (
    <section
      id="history"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 bg-gradient-to-br from-[#004d52] via-[#01747A] to-[#005a5f] text-white border-b border-[#015e63] overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header & Prev/Next Controls */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-200 font-bold mb-3 flex items-center gap-2.5">
              <span className="inline-block w-6 h-[2px] bg-[#69d5bf]" />
              <span>2020 — 2026</span>
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-white">
              Company milestones
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Previous milestone"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/35 text-white flex items-center justify-center transition-colors hover:bg-white hover:text-[#004d52] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next milestone"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === MILESTONES.length - 1}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/35 text-white flex items-center justify-center transition-colors hover:bg-white hover:text-[#004d52] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Year Jump Pills */}
        <nav
          aria-label="Jump to milestone"
          className="flex items-center gap-1.5 sm:gap-2 flex-wrap my-7 sm:my-8"
        >
          {MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => goTo(idx)}
                className={`font-mono text-sm px-3.5 py-1.5 rounded-[4px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#b5ede1] text-[#004d52] font-bold"
                    : "text-teal-100/90 hover:bg-white/15 hover:text-white"
                }`}
              >
                {item.year}
              </button>
            );
          })}
        </nav>

        {/* Horizontal Scroll-Snap Timeline */}
        <ol
          ref={trackRef}
          tabIndex={0}
          aria-label="Company milestones"
          className="flex overflow-x-auto snap-x snap-mandatory pb-4 focus:outline-none [scrollbar-width:thin] [scrollbar-color:rgba(181,237,225,0.45)_transparent]"
        >
          {MILESTONES.map((item, idx) => {
            const isLast = idx === MILESTONES.length - 1;
            return (
              <li
                key={item.year}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                id={`y${item.year}`}
                className="flex-none w-[82%] sm:w-1/2 lg:w-1/3 snap-start relative pr-8 pb-2"
              >
                {/* Big Year Display */}
                <time
                  dateTime={item.year}
                  className="block font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#a4e9da] leading-none mb-5"
                >
                  {item.year}
                </time>

                {/* Connecting Line + Rotated Diamond Node */}
                <div className="relative flex items-center mb-7">
                  <span className="w-2 h-2 bg-[#69d5bf] rotate-45 shrink-0 block" />
                  {!isLast && (
                    <span className="h-px bg-white/30 flex-1 block -mr-8" />
                  )}
                </div>

                {/* Milestone Copy */}
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-teal-50/90 text-sm sm:text-base leading-relaxed max-w-[35ch]">
                  {item.description}
                </p>
              </li>
            );
          })}
          {/* Trailing spacer so last milestone can snap cleanly to the left */}
          <li aria-hidden="true" className="flex-none w-[18%] sm:w-1/2 lg:w-2/3" />
        </ol>
      </div>
    </section>
  );
}
