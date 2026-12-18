"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Save,
  RotateCcw,
  Eye,
  Edit3,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Globe,
  RefreshCw,
} from "lucide-react";
import { CMSHomePageContent } from "@/lib/cms/types";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { ReferenceEngineeringProcess } from "@/components/home/ReferenceEngineeringProcess";
import { ReferenceIndustriesSection } from "@/components/home/ReferenceIndustriesSection";
import { ReferenceCaseStudiesSection } from "@/components/home/ReferenceCaseStudiesSection";
import { ReferenceContactSection } from "@/components/home/ReferenceContactSection";

const PAGES = [
  { label: "Home (/)", path: "/" },
  { label: "About (/about)", path: "/about" },
  { label: "Team (/about/.../team)", path: "/about/our-design-manufacturing-experts-engineers-team" },
  { label: "Capabilities (/capabilities)", path: "/capabilities" },
  { label: "Products (/products)", path: "/products" },
  { label: "Product Gallery (/portfolio)", path: "/portfolio" },
  { label: "Case Studies (/case-studies)", path: "/case-studies" },
  { label: "Events (/events)", path: "/events" },
  { label: "Quality (/quality)", path: "/quality" },
  { label: "Careers (/careers)", path: "/careers" },
  { label: "Contact (/contact)", path: "/contact" },
];

export function VisualMirrorEditor() {
  const [selectedPage, setSelectedPage] = useState("/");
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [homeData, setHomeData] = useState<CMSHomePageContent | null>(null);
  const [originalData, setOriginalData] = useState<CMSHomePageContent | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/homepage", { cache: "no-store" })
      .then((r) => r.json())
      .then((res) => {
        if (res?.success && res.homepage) {
          setHomeData(res.homepage);
          setOriginalData(res.homepage);
        }
      })
      .catch(() => {});
  }, []);

  const updateWhoWeAre = (field: "badge" | "paragraph1" | "ctaText" | "ctaHref", value: string) => {
    if (!homeData) return;
    setHomeData({
      ...homeData,
      whoWeAre: {
        ...homeData.whoWeAre,
        [field]: value,
      },
    });
    setDirty(true);
    setStatus(null);
  };

  const handleSave = async () => {
    if (!homeData) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ homepage: homeData }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setOriginalData(homeData);
        setDirty(false);
        setStatus({ type: "success", msg: "Saved & published to live site." });
      } else {
        setStatus({ type: "error", msg: data.error || "Failed to save changes." });
      }
    } catch {
      setStatus({ type: "error", msg: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    if (originalData) {
      setHomeData(originalData);
      setDirty(false);
      setStatus(null);
    }
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0d1618] shadow-2xl">
      {/* Sticky Admin Control Bar */}
      <div className="sticky top-0 z-40 bg-[#0d1618]/95 backdrop-blur-md border-b border-white/15 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#54c4cb] font-bold">
            <Globe className="w-4 h-4" />
            <span>Visual Mirror</span>
          </div>

          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="px-3 py-1.5 bg-neutral-900 border border-white/15 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#01747A]"
          >
            {PAGES.map((p) => (
              <option key={p.path} value={p.path}>
                {p.label}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-lg border border-white/15 overflow-hidden bg-neutral-900">
            <button
              type="button"
              onClick={() => setMode("edit")}
              className={`px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 cursor-pointer ${
                mode === "edit" ? "bg-[#01747A] text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("preview")}
              className={`px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 cursor-pointer ${
                mode === "preview" ? "bg-[#01747A] text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </button>
          </div>

          {dirty && (
            <span className="text-[11px] font-mono text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2.5 py-1 rounded-md">
              Unsaved changes
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {status && (
            <span
              className={`text-xs font-mono flex items-center gap-1.5 px-2.5 py-1 rounded-md ${
                status.type === "success"
                  ? "bg-emerald-950/70 text-emerald-300 border border-emerald-500/40"
                  : "bg-rose-950/70 text-rose-300 border border-rose-500/40"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5" />
              )}
              <span>{status.msg}</span>
            </span>
          )}

          {dirty && (
            <button
              type="button"
              onClick={handleDiscard}
              className="px-3 py-1.5 text-xs font-mono text-neutral-300 hover:text-white border border-white/15 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Discard</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !dirty}
            className="px-4 py-1.5 bg-[#01747A] hover:bg-[#008c93] disabled:opacity-45 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saving ? "Publishing..." : "Save & Publish"}</span>
          </button>

          <Link
            href={selectedPage}
            target="_blank"
            className="px-3 py-1.5 text-xs font-mono text-neutral-300 hover:text-white border border-white/15 rounded-lg flex items-center gap-1.5"
          >
            <span>View Live</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Mirror Canvas */}
      {selectedPage === "/" ? (
        <div className="bg-[#f8faf9] text-[#141f22]">
          {mode === "edit" && homeData && (
            <div className="bg-[#141f22] text-white px-6 py-4 border-b border-white/10">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#54c4cb] mb-3">
                Inline Quick-Edit · Who We Are Section (live preview below)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={homeData.whoWeAre.badge}
                  onChange={(e) => updateWhoWeAre("badge", e.target.value)}
                  placeholder="Section Kicker"
                  className="px-3 py-2 bg-neutral-900 border border-dashed border-[#54c4cb]/50 rounded-lg text-xs text-white font-mono"
                />
                <input
                  type="text"
                  value={homeData.whoWeAre.ctaText}
                  onChange={(e) => updateWhoWeAre("ctaText", e.target.value)}
                  placeholder="CTA Button Label"
                  className="px-3 py-2 bg-neutral-900 border border-dashed border-[#54c4cb]/50 rounded-lg text-xs text-white font-mono"
                />
                <input
                  type="text"
                  value={homeData.whoWeAre.paragraph1}
                  onChange={(e) => updateWhoWeAre("paragraph1", e.target.value)}
                  placeholder="Description"
                  className="px-3 py-2 bg-neutral-900 border border-dashed border-[#54c4cb]/50 rounded-lg text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* Exact Live Frontend Components */}
          <WhoWeAreSection content={homeData?.whoWeAre} />
          <ReferenceEngineeringProcess />
          <ReferenceIndustriesSection />
          <ReferenceCaseStudiesSection />
          <ReferenceContactSection />
        </div>
      ) : (
        <div className="w-full h-[78vh] bg-white">
          <iframe
            key={selectedPage}
            src={selectedPage}
            title={`Visual Mirror - ${selectedPage}`}
            className="w-full h-full border-0"
          />
        </div>
      )}
    </div>
  );
}
