"use client";

import React from "react";

interface DiagramSvgBlockProps {
  svg: string;
  label?: string;
}

export function DiagramSvgBlock({ svg }: DiagramSvgBlockProps) {
  return (
    <div className="w-full relative rounded-2xl bg-white border border-[#d8dedf] p-4 sm:p-6 shadow-xs">
      <div
        className="w-full overflow-x-auto [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-w-[760px] [&_svg]:mx-auto"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
