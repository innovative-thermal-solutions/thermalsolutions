import { Metadata } from "next";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Phone, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Skiving Technology for Custom Heat Sinks | ITS Cooling",
  description:
    "Explore how skiving forms thin, closely spaced heat sink fins from solid copper or aluminum. Discuss material, airflow and fin geometry with ITS Cooling.",
};

const SKIVING_BENEFITS = [
  {
    title: "A continuous heat path",
    desc: "Heat travels from the mounting surface into the fins through the same piece of metal. There is no joint to bond or solder at the fin root.",
  },
  {
    title: "More area in a small footprint",
    desc: "Thin fins can fit closely together. Their exposed faces add cooling surface above a base whose width and length may already be fixed.",
  },
  {
    title: "Fin spacing that suits the airflow",
    desc: "Tighter spacing adds surface area but increases resistance to airflow. Fin pitch and height need to suit the fan and the space inside the enclosure.",
  },
];

const DESIGN_STEPS = [
  {
    step: "01",
    title: "Locate the heat source",
    desc: "Identify the component footprint, heat load and maximum allowable temperature.",
  },
  {
    step: "02",
    title: "Choose the base material",
    desc: "Copper can help spread heat from a concentrated source. Aluminum can help meet a tighter weight allowance.",
  },
  {
    step: "03",
    title: "Set the fin geometry",
    desc: "Balance fin height, thickness and pitch against the available envelope, airflow direction and pressure drop.",
  },
  {
    step: "04",
    title: "Check the design",
    desc: "Use thermal analysis and, where appropriate, prototype testing to evaluate temperatures under the intended operating conditions.",
  },
];

const STARTING_POINTS = [
  "Drawing, model or available mounting footprint",
  "Heat load and temperature limit at the component",
  "Inlet air temperature, fan details and airflow direction",
  "Material preference, target quantity and timing",
];

const SKIVING_FAQS = [
  {
    q: "How does skiving differ from extrusion?",
    a: "Extrusion pushes metal through a die to create a continuous profile. Skiving forms each fin with a separate cut from the base. The choice depends on the fin profile, material and quantity your project needs.",
  },
  {
    q: "Will more fins always improve cooling?",
    a: "With a given fan, narrower passages can reduce the airflow through the heat sink. The best spacing depends on the fan’s pressure and flow characteristics and the surrounding enclosure.",
  },
  {
    q: "Can I start with an existing heat sink?",
    a: "Yes. Share its drawing, the operating conditions and the temperature or packaging issue you want to address.",
  },
];

export default function SkivingTechnologyPage() {
  return (
    <main id="main-content" className="w-full min-h-screen bg-[#f8faf9] text-[#141f22]">
      {/* 1. Standard White/Light Grid Hero Section */}
      <section className="relative w-full border-b border-[#d8dedf] bg-white overflow-hidden pt-32 lg:pt-36 pb-16 lg:pb-20">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,116,122,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,116,122,0.12) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-4">
              SKIVING TECHNOLOGY · HEAT SINKS
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-serif font-medium tracking-tight text-[#141f22] leading-[1.02] mb-6">
              One solid base.<br />
              <span className="text-[#00747a]">Fins cut from copper or aluminum.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed mb-8 font-normal">
              Skiving raises thin fins directly from a solid metal base. The fins give heat more surface area to escape into the passing air, even when space around a component is limited.
            </p>

            <a
              href="#start"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#00747a] hover:bg-[#005d62] text-white font-mono text-xs uppercase tracking-wider font-bold rounded shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <span>Discuss your heat sink design</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Video Stage Card */}
          <div className="lg:col-span-6">
            <figure className="border border-[#d1dcda] rounded-2xl overflow-hidden bg-white shadow-lg">
              <div className="px-5 py-3.5 border-b border-[#e5ecea] flex items-center justify-between font-mono text-xs font-bold tracking-[0.08em] text-[#00747a] uppercase">
                <span>SKIVING PROCESS</span>
                <span>HEAT SINK</span>
              </div>
              <div className="relative aspect-[4/3] bg-[#ebf1ef]">
                <video
                  src="/videos/technologies/skiving-process.mp4"
                  poster="/images/technologies/skiving-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label="Skiving process demonstration"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="px-5 py-3.5 border-t border-[#e5ecea] font-mono text-xs text-slate-600">
                Skiving process demonstration
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sub-navigation bar */}
      <div className="bg-white border-b border-[#dae4e1]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-3.5 flex items-center justify-between font-mono text-xs font-bold tracking-wider">
          <span className="text-[#141f22] uppercase">SKIVING TECHNOLOGY</span>
          <a href="#start" className="text-[#00747a] hover:text-[#005d62] underline underline-offset-4">
            Get started
          </a>
        </div>
      </div>

      {/* 2. What is Skiving? */}
      <section className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-3">
            The process, explained
          </p>
          <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] leading-[1.06] mb-5">
            What is <span className="text-[#00747a]">skiving?</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            A blade takes a shallow cut across a metal blank. Before the cut separates from the base, the tool bends the thin layer upright. Repeating this stroke creates a row of parallel fins with a continuous metal path from the base into each fin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKIVING_BENEFITS.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#d8dedf] border-t-2 border-t-[#00747a] rounded-xl p-7 shadow-2xs"
            >
              <h3 className="text-xl font-serif font-medium text-[#141f22] mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Designing a Skived Heat Sink */}
      <section className="w-full bg-[#e6f0ee] border-y border-[#d1dcda] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-3">
              From concept to geometry
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] leading-[1.06] mb-5">
              Designing a <span className="text-[#00747a]">skived heat sink</span>
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              For an inverter, power converter or other compact electronics assembly, the heat source and the air available to cool it guide the design.
            </p>
          </div>

          <ol className="lg:col-span-7 divide-y divide-[#afc6c4] border-y border-[#afc6c4]">
            {DESIGN_STEPS.map((item) => (
              <li key={item.step} className="py-6 flex gap-6 items-start">
                <span className="font-mono text-sm font-bold text-[#00747a] pt-1 shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xl font-serif font-medium text-[#141f22] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Engineering CTA Section (#start) */}
      <section id="start" className="w-full bg-[#074f54] text-white py-16 lg:py-24 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a9dcda] font-bold mb-3">
              Talk to ITS engineering
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-white leading-[1.06] mb-5">
              Could skiving fit your design?
            </h2>
            <p className="text-[#d7e9e8] text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Send a drawing or describe the part you need to cool. Our engineering team can review the available space and cooling requirements with you.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:Engineering@itscooling.com?subject=Skived%20heat%20sink%20project"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-[#e9f5f5] text-[#00595d] font-mono text-xs uppercase tracking-wider font-bold rounded shadow-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email our engineering team</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+15197634454"
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/30 hover:border-white/60 text-white font-mono text-xs uppercase tracking-wider font-bold rounded transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+1 (519) 763-4454</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white/5 border border-white/15 rounded-2xl p-8">
            <h3 className="text-xl font-serif font-medium text-white mb-5">
              A useful starting point
            </h3>
            <ul className="divide-y divide-white/20">
              {STARTING_POINTS.map((point) => (
                <li key={point} className="py-3.5 flex items-start gap-3 text-[#e4f2f1] text-sm sm:text-base">
                  <CheckCircle2 className="w-4 h-4 text-[#a9dcda] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Common Questions */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00747a] font-bold mb-3">
              Common questions
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium tracking-tight text-[#141f22] leading-[1.06]">
              Before we <span className="text-[#00747a]">begin.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#c2d1cf] border-y border-[#c2d1cf]">
            {SKIVING_FAQS.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-base sm:text-lg text-[#141f22] hover:text-[#00747a] transition-colors">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#00747a] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
