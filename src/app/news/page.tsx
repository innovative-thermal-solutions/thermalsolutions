import { Metadata } from "next";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { LINKEDIN_COMPANY_URL, NEWS_POSTS } from "@/data/newsData";
import { SubpageCta } from "@/components/common/SubpageCta";

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "News & LinkedIn Updates | Innovative Thermal Solutions (ITS Cooling)",
  description:
    "Latest company news, trade show highlights, and engineering updates from Innovative Thermal Solutions Inc. (ITS Cooling).",
};

export default function NewsPage() {
  return (
    <main id="main-content" className="w-full min-h-screen bg-[#f8faf9] text-[#141f22]">
      {/* 1. Standard Pattern Hero Section */}
      <section className="relative w-full border-b border-[#d8dedf] bg-white overflow-hidden pt-32 lg:pt-36 pb-16 lg:pb-20">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,116,122,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,116,122,0.12) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 relative z-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-4">
            LATEST UPDATES · LINKEDIN &amp; COMPANY NEWS
          </p>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-serif font-medium tracking-tight text-[#141f22] leading-[0.98] sm:leading-[0.96] max-w-4xl mb-6">
            Company news.<br />
            <span className="text-[#00747a]">&amp; LinkedIn updates.</span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-normal">
            Follow our engineering milestones, international trade show highlights, and team updates directly from Innovative Thermal Solutions Inc. (ITS Cooling).
          </p>

          <a
            href={LINKEDIN_COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#00747a] hover:bg-[#005d62] text-white font-mono text-xs uppercase tracking-wider font-bold rounded shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <LinkedInIcon className="w-4 h-4" />
            <span>Follow ITS Cooling on LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 2. News Feed Section */}
      <section className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-16 lg:py-20">
        <div className="space-y-12">
          {NEWS_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#d8dedf] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Media Column */}
                {post.videoUrl && (
                  <div className="lg:col-span-5 bg-[#0f1719] flex items-center justify-center p-4 sm:p-6">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={post.thumbnailUrl}
                      className="w-full max-h-[540px] rounded-xl object-contain bg-black shadow-lg"
                    >
                      <source src={post.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}

                {/* Content Column */}
                <div
                  className={`${
                    post.videoUrl ? "lg:col-span-7" : "lg:col-span-12"
                  } p-8 sm:p-10 lg:p-12 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#e6f4f5] text-[#00747a] border border-[#00747a]/20 font-bold">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-[#00747a]" />
                        {post.date}
                      </span>
                      {post.location && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                          <MapPin className="w-3.5 h-3.5 text-[#00747a]" />
                          {post.location}
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#141f22] leading-tight mb-5">
                      {post.headline}
                    </h2>

                    <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
                      {post.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono text-[#00747a] bg-[#f1f8f8] border border-[#d4e7e8] px-2.5 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Published by Innovative Thermal Solutions Inc. (ITS Cooling)
                    </span>
                    <a
                      href={post.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00747a] hover:bg-[#005d62] text-white font-mono text-xs uppercase tracking-wider font-bold rounded transition-colors"
                    >
                      <LinkedInIcon className="w-3.5 h-3.5" />
                      <span>View Post on LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SubpageCta />
    </main>
  );
}
