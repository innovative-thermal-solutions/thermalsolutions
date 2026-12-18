import Link from "next/link";
import { CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Thank You | Innovative Thermal Solutions",
  description:
    "Thank you for contacting Innovative Thermal Solutions Inc. Our thermal engineering team will review your inquiry shortly.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-[#141f22] pt-32 pb-24 px-6 sm:px-8 lg:px-12 flex items-center">
      <div className="max-w-2xl mx-auto w-full bg-white border border-[#d8dedf] rounded-2xl p-8 sm:p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-full bg-[#e6f4f5] text-[#00747a] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00747a] font-bold mb-3">
          INQUIRY RECEIVED
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-[#141f22] mb-4">
          Thank you for reaching out.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
          Our thermal engineering team in Guelph, Ontario has received your project details and will
          respond within one business day.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00747a] hover:bg-[#005d62] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#d8dedf] hover:border-[#00747a] text-[#141f22] text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-colors"
          >
            <span>Explore Product Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
