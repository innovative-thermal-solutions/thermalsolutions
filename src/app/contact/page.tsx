"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Upload,
  ShieldCheck,
  Building2,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const localSalesReps = [
  {
    name: "Centre Frequency Technical Marketing, LLC",
    url: "https://www.cf-tm.com/index.html",
    logo: "/images/reps/centre-frequency.webp",
  },
  {
    name: "Meritage Sales, Inc",
    url: "https://www.meritagesales.com",
    logo: "/images/reps/meritage-sales.webp",
  },
  {
    name: "Quadrep-Ferrari Technologies, Inc",
    url: "https://quadrep-ferrari.com",
    logo: "/images/reps/quadrep-ferrari.webp",
  },
  {
    name: "Excelsior Sales",
    url: "https://www.excelsiorsales.com",
    logo: "/images/reps/excelsior-sales.webp",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organization: "",
    address: "",
    message: "",
  });

  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [sliderValue, setSliderValue] = useState(0);
  const isHumanVerified = sliderValue >= 95;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isHumanVerified) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      router.push("/thank-you");
    }, 700);
  };

  return (
    <main id="main-content" className="w-full min-h-screen bg-[#f8faf9]">
      {/* 1. Header Banner */}
      <section className="relative w-full min-h-[540px] lg:min-h-[620px] border-b border-[#d8dedf] bg-[#f8faf9] overflow-hidden pt-28 lg:pt-32 flex flex-col justify-end text-center">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,116,122,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,116,122,0.12) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 py-12 lg:py-16 flex flex-col items-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-4">
            CONTACT ITS COOLING · GUELPH, ONTARIO
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-serif font-medium tracking-tight text-[#141f22] leading-[0.98] sm:leading-[0.96] mb-6">
            Tell us what is.<br />
            <span className="text-[#00747a]">Getting too hot.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-6 font-normal">
            Custom heat sinks and liquid cold plate manufacturers &amp; engineers in Guelph, Ontario. Designing and manufacturing for demanding thermal challenges.
          </p>

          <a
            href="#inquiry"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#00747a] hover:bg-[#005d62] text-white font-mono text-xs uppercase tracking-wider font-bold rounded shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Submit Engineering Inquiry</span>
            <span className="text-sm">↘</span>
          </a>
        </div>
      </section>

      {/* 2. Main Contact Form & Direct Details Grid */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#d8dedf] p-8 sm:p-12 shadow-sm">
            <div className="mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00747a] font-bold block mb-2">
                Turnkey Engineering Inquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#141f22] tracking-tight">
                Send Us Your Project Requirements
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Have a thermal challenge, mechanical envelope, or 3D CAD to review? Submit your details below for direct engineering evaluation.
              </p>
            </div>

            {submitted ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-6 border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-medium text-[#141f22] tracking-tight mb-2">
                  Inquiry Received
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you for contacting Innovative Thermal Solutions. An engineering specialist from our Guelph facility will review your thermal constraints and respond promptly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: "",
                      lastName: "",
                      email: "",
                      phone: "",
                      organization: "",
                      address: "",
                      message: "",
                    });
                    setFileName(null);
                  }}
                  className="px-6 py-3 bg-[#00747a] text-white font-mono text-xs uppercase tracking-wider rounded-lg hover:bg-[#005d62] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      required
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      required
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      Cell Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (xxx) xxx-xxxx"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-organization"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      Your Organization (if Any)
                    </label>
                    <input
                      id="contact-organization"
                      type="text"
                      placeholder="Company or institution"
                      value={formData.organization}
                      onChange={(e) =>
                        setFormData({ ...formData, organization: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-address"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                    >
                      Organization Address
                    </label>
                    <input
                      id="contact-address"
                      type="text"
                      placeholder="City, State/Province, Country"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2"
                  >
                    Message / Thermal Project Specifications
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about heat load, target temperatures, flow rates, cooling type (air vs liquid), or packaging restrictions..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#00747a] focus:bg-white transition-all"
                  />
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  We use the information in this form to answer your inquiry and prepare a quote.
                  Files are handled as confidential and stored with our service providers, which may
                  be outside Canada. See our{" "}
                  <Link href="/privacy-policy" className="text-[#00747a] underline hover:text-[#141f22]">
                    Privacy policy
                  </Link>
                  .
                </p>

                {/* Anti-Spam Verification Slider */}
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="contact-spam-slider"
                      className="text-xs font-mono uppercase tracking-wider font-bold text-slate-700"
                    >
                      {isHumanVerified ? "Verified — Ready to submit" : "Slide right to verify you are human"}
                    </label>
                    <span className={`text-[11px] font-mono font-bold ${isHumanVerified ? "text-emerald-600" : "text-slate-400"}`}>
                      {isHumanVerified ? "✓ Verified" : `${sliderValue}%`}
                    </span>
                  </div>
                  <input
                    id="contact-spam-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className="w-full accent-[#00747a] cursor-pointer"
                    aria-label="Slide right to verify you are human"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-col gap-1 text-xs font-mono text-slate-500">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Confidentiality &amp; NDAs respected.</span>
                    </div>
                    <span className="pl-6 font-sans text-[11px] text-slate-500">
                      Do not upload export-controlled data;{" "}
                      <Link
                        href="/terms#what-you-send-us"
                        className="text-[#00747a] underline hover:text-[#141f22]"
                      >
                        see terms &sect;3
                      </Link>
                      .
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !isHumanVerified}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#00747a] hover:bg-[#005d62] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>{loading ? "Submitting..." : "Submit Inquiry"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Info Card */}
            <div className="bg-white rounded-2xl border border-[#d8dedf] p-8 shadow-sm">
              <h3 className="text-xl font-serif font-medium text-[#141f22] mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#00747a]" />
                <span>Headquarters &amp; Facility</span>
              </h3>

              <div className="space-y-6 text-sm text-slate-700">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00747a]/10 text-[#00747a] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-900 mb-1">
                      Facility Address
                    </h4>
                    <p className="leading-relaxed">
                      290 Southgate Drive, Unit #2,<br />
                      Guelph, ON N1G 4P5, Canada
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00747a]/10 text-[#00747a] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-900 mb-1">
                      Contact Number
                    </h4>
                    <a
                      href="tel:+15197634454"
                      className="text-base font-bold font-mono text-[#00747a] hover:underline"
                    >
                      +1 (519) 763-4454
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00747a]/10 text-[#00747a] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-900 mb-1">
                      Direct Email
                    </h4>
                    <a
                      href="mailto:Engineering@itscooling.com"
                      className="text-sm font-semibold font-mono text-[#00747a] hover:underline"
                    >
                      Engineering@itscooling.com
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00747a]/10 text-[#00747a] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-900 mb-1">
                      Business Hours
                    </h4>
                    <p className="text-slate-600 font-mono text-xs">
                      Monday – Friday: 8:30 AM – 5:00 PM EST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white rounded-2xl border border-[#d8dedf] overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-slate-700">
                  Guelph, Ontario Facility Map
                </span>
                <a
                  href="https://maps.google.com/?q=290+Southgate+Dr+%232,+Guelph,+ON+N1G+4P5,+Canada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#00747a] hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full h-[260px] relative">
                <iframe
                  title="ITS Cooling Guelph Facility Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2894.0461131315838!2d-80.21957602383121!3d43.501373571109745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b84e9390700e9%3A0xe7d72b3808c2f82a!2s290%20Southgate%20Dr%20%232%2C%20Guelph%2C%20ON%20N1G%204P5%2C%20Canada!5e0!3m2!1sen!2sin!4v1737412757091!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Local Sales Representatives Section */}
      <section className="w-full py-16 lg:py-24 bg-white border-t border-[#d8dedf]">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-[#00747a] font-bold block mb-2">
              North American Network
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-[#141f22]">
              Local Sales Representatives
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto mt-2">
              Dedicated regional technical sales representation providing direct, in-person consultation across key manufacturing and defense regions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {localSalesReps.map((rep) => (
              <a
                key={rep.name}
                href={rep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-between p-6 bg-[#f8faf9] rounded-xl border border-[#d8dedf] hover:border-[#00747a] hover:shadow-md transition-all text-center"
              >
                <div className="h-24 w-full flex items-center justify-center mb-4 p-2 bg-white rounded-lg border border-slate-100">
                  <Image
                    src={rep.logo}
                    alt={rep.name}
                    width={220}
                    height={100}
                    className="max-h-16 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-800 group-hover:text-[#00747a] transition-colors">
                  <span>{rep.name}</span>
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
