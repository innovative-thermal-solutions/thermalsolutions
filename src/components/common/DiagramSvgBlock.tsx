"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface DiagramSvgBlockProps {
  svg: string;
  label?: string;
}

export function DiagramSvgBlock({ svg, label = "Copy SVG" }: DiagramSvgBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(svg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
    }
  };

  return (
    <div className="w-full relative rounded-2xl bg-white border border-[#d8dedf] p-4 sm:p-6 shadow-xs">
      <div className="flex justify-end mb-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider rounded border border-[#d8dedf] bg-[#f8faf9] hover:bg-[#e6eef0] text-[#141f22] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#00747a]" />
              <span>{label}</span>
            </>
          )}
        </button>
      </div>
      <div
        className="w-full overflow-x-auto [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-w-[760px] [&_svg]:mx-auto"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
