"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCw, Check, Pause, Play } from "lucide-react";
import { CMSHomePageContent } from "@/lib/cms/types";

interface Props {
  content?: CMSHomePageContent["hero"];
}

const HERO_VIDEO_SEGMENTS = [
  { start: 0, end: 4.92, title: "01 / FRICTION STIR WELDING" },
  { start: 4.92, end: 9.66, title: "02 / SKIVING" },
  { start: 9.66, end: 13.79, title: "03 / 5-AXIS MACHINING" },
  { start: 13.79, end: 15.66, title: "04 / METAL JOINING" },
  { start: 15.66, end: 17.85, title: "05 / PRECISION MACHINING" },
];

export function ReferenceHeroSection({ content }: Props) {
  const [liquidHero, setLiquidHero] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTitleIndex, setActiveTitleIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroData = content || {
    badge: "THERMAL ENGINEERING. WITHOUT LIMITS.",
    titleLine1: "INNOVATIVE THERMAL",
    titleLine2: "SOLUTIONS",
    subtitle: "From Thermal Design to Manufacturing",
    primaryCtaText: "Explore our solutions",
    primaryCtaHref: "#solutions",
    secondaryCtaText: "Talk to an engineer",
    videoUrl: "/videos/hero-sequence-loop.mp4",
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onTimeUpdate = () => {
      const t = vid.currentTime;
      let idx = HERO_VIDEO_SEGMENTS.findIndex((seg) => t >= seg.start && t < seg.end);
      if (idx === -1) idx = HERO_VIDEO_SEGMENTS.length - 1;
      const seg = HERO_VIDEO_SEGMENTS[idx];
      const segDuration = seg.end - seg.start;
      setActiveTitleIndex(idx);
      setProgress(segDuration > 0 ? ((t - seg.start) / segDuration) * 100 : 100);
    };
    vid.addEventListener("timeupdate", onTimeUpdate);
    return () => vid.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  const togglePause = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  const openInquiry = (cooling?: string) => {
    window.dispatchEvent(
      new CustomEvent("its-reference-modal", {
        detail: { type: "open-inquiry", payload: { cooling } },
      })
    );
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col justify-between bg-[#0f1719] text-[#f4f6ef] overflow-hidden border-b border-slate-800">
      {/* Background Video Layer - Perfectly Sequenced Seamless Video Loop */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center opacity-85 brightness-105 scale-105"
        >
          <source src={heroData.videoUrl || "/videos/hero-sequence-loop.mp4"} type="video/mp4" />
        </video>
        {/* Soft gradient overlay for text readability without washing out the video */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1719]/85 via-[#0f1719]/45 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1719] via-transparent to-[#0f1719]/40 z-10" />
      </div>

      {/* Top-Right Pause Button (never overlaps lower-right title) */}
      <button
        type="button"
        onClick={togglePause}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        className="absolute top-24 sm:top-28 right-6 sm:right-8 lg:right-12 z-30 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0f1719]/70 hover:bg-[#0f1719]/90 border border-white/20 text-[11px] font-mono uppercase tracking-wider text-white backdrop-blur-sm transition-colors cursor-pointer"
      >
        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline">{isPaused ? "Play" : "Pause"}</span>
      </button>

      {/* Lower-Right Video Sequence Title + Thin Progress Bar (moves above stats row on mobile) */}
      <div className="relative sm:absolute sm:bottom-28 lg:bottom-32 right-0 sm:right-8 lg:right-12 px-6 sm:px-0 pb-4 sm:pb-0 z-20 flex flex-col items-end text-right pointer-events-none">
        <span className="text-[10px] sm:text-xs font-mono tracking-[0.18em] text-white/90 font-semibold uppercase mb-1.5 drop-shadow">
          {HERO_VIDEO_SEGMENTS[activeTitleIndex].title}
        </span>
        <div className="w-36 sm:w-48 h-[2px] bg-white/25 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#00747a] transition-all duration-150"
            style={{ width: `${Math.max(4, Math.min(100, progress))}%` }}
          />
        </div>
      </div>

      {/* Blueprint Grid with Ambient Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(117,185,181,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(117,185,181,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(90deg, transparent, #000 25%)",
        }}
      />
      <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-[#00747a]/20 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-36 sm:pt-44 lg:pt-52 pb-16 relative z-10 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl">
          {/* Main Hero Copy */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#00747a] shadow-[0_0_8px_#00747a]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9da8a9] font-semibold">
              {heroData.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-bold tracking-tight text-white leading-[1.05] mb-6 uppercase">
            {heroData.titleLine1} <br className="hidden sm:inline" />
            <span className="text-[#00747a]">{heroData.titleLine2}</span>
          </h1>

          <p className="text-slate-200 text-lg sm:text-2xl font-medium leading-relaxed max-w-2xl mb-8">
            {heroData.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={heroData.primaryCtaHref || "#solutions"}
              className="inline-flex items-center justify-between gap-6 px-7 py-4 bg-[#00747a] hover:bg-[#005d62] text-white font-bold text-xs uppercase tracking-wider rounded transition-all transform hover:-translate-y-0.5 shadow-md shadow-[#00747a]/20"
            >
              <span>{heroData.primaryCtaText || "Explore our solutions"}</span>
              <span className="text-lg">↗</span>
            </a>

            <button
              onClick={() => openInquiry()}
              className="inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#00747a] transition-colors cursor-pointer"
            >
              <span>{heroData.secondaryCtaText || "Talk to an engineer"}</span>
              <span className="text-lg">↗</span>
            </button>
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="w-full bg-[#07191f] border-t border-slate-800/80 py-6 px-6 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold font-mono text-[#00747a]">75+</span>
            <span className="text-slate-300 font-sans">
              years of combined <br />
              <strong>engineering experience</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold font-mono text-[#00747a]">5-axis</span>
            <span className="text-slate-300 font-sans">
              precision CNC <br />
              <strong>manufacturing in-house</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xl font-bold font-mono text-[#00747a]">In-house</span>
            <span className="text-slate-300 font-sans">
              friction stir welding <br />
              <strong>solid-state technology</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-base font-bold font-mono text-[#00747a]">North America</span>
            <span className="text-slate-300 font-sans">
              engineering &amp; manufacturing <br />
              <strong>with global production partners</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
