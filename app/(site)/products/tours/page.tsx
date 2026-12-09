import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { GlassTiltCard } from "@/components/GlassTiltCard";
import { MagneticLink } from "@/components/MagneticButton";
import { PanoramaBackdrop } from "@/components/tours/PanoramaBackdrop";
import { coverScene, credits, findTour, tours } from "@/lib/tours/data";
import {
  Cube,
  ArrowRight,
  ArrowUpRight,
  HandGrabbing,
  Path,
  DeviceMobile,
  ShareNetwork,
  Key,
  Images,
  Compass,
  ClipboardText,
  Camera,
  RocketLaunch,
} from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "360° Virtual Tours - PhiNova",
  description:
    "Interactive 360° walk-through tours for hostels, hotels, offices and homes. Opens on any phone, shared with one link, hosted on your own website.",
};

const FEATURES = [
  { icon: Path, title: "Room-to-room navigation", body: "Arrows on doorways move the visitor to the next room, and a room list jumps anywhere in the property." },
  { icon: DeviceMobile, title: "Built for phones on mobile data", body: "Opens in the browser with nothing to install. Panoramas are compressed and only load when someone opens the tour." },
  { icon: ShareNetwork, title: "One link per room", body: "Share a room on WhatsApp, in a listing or as a QR code at reception. The link opens on that exact room." },
  { icon: Compass, title: "A clear route", body: "We set the opening view of every room and the order a visitor walks, so the tour tells the story you want." },
  { icon: Images, title: "Easy to update", body: "Renovated a room? We replace one panorama. The links and the rest of the tour stay as they are." },
  { icon: Key, title: "You own the files", body: "The tour is plain files on your own website. No per-month viewer subscription and no lock-in." },
];

const STEPS = [
  { icon: ClipboardText, title: "Plan", body: "We agree which rooms and areas to show, and the route a visitor should walk." },
  { icon: Camera, title: "Capture", body: "One visit with a 360° camera. Each room is shot from a fixed point at eye level." },
  { icon: Path, title: "Connect", body: "We link the rooms with clickable arrows, label them and set each opening view." },
  { icon: RocketLaunch, title: "Launch", body: "You review and request changes, then share the link and embed it on your site." },
];

const PACKAGES = [
  { tier: "Starter", size: "Up to 8 scenes", use: "A single unit, a show apartment or a small guesthouse.", popular: false,
    features: ["One capture visit", "A link for every room", "One round of changes"] },
  { tier: "Property", size: "Up to 25 scenes", use: "A hostel, hotel or office floor, including common areas and grounds.", popular: true,
    features: ["Everything in Starter", "Drone and neighbourhood views", "Booking or contact button in the tour", "QR code for reception", "Embedded on your website"] },
  { tier: "Custom", size: "Multi-site or ongoing", use: "Several buildings, phased openings, or tours that change each season.", popular: false,
    features: ["Scheduled re-shoots", "Hosting and updates", "Floor plan on request"] },
];

const FAQS = [
  { q: "Do visitors need an app or a VR headset?", a: "No. The tour opens in any modern browser on a phone, tablet or computer." },
  { q: "How long does it take?", a: "Capture is usually one visit. A tour of around 20 scenes is typically ready for review within a week of the shoot." },
  { q: "Can you show the area around the property?", a: "Yes. We add 360° drone shots of the building and street-level views of the neighbourhood, linked together and labelled with nearby places such as the campus gate, shops and transport. Drone flights need Ghana Civil Aviation Authority approval, so we plan them into the shoot." },
  { q: "Can you use photos we already have?", a: "Only full 360° panoramas (2:1, from cameras such as Insta360 or Ricoh Theta). Ordinary photos cannot become a walk-through." },
  { q: "Where is the tour hosted?", a: "On your own website, or on ours if you prefer. The tour is plain files, so moving it later is straightforward." },
];

export default function ToursPage() {
  const heroTour = findTour("suites") ?? tours[0];
  const hero = coverScene(heroTour);

  return (
    <div className="min-h-[100dvh] pt-28 px-4 pb-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Hero — a plain glass panel (no tilt), so dragging the live panorama feels steady */}
        <Reveal>
          <div className="glass px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-5">
                <Cube size={28} weight="duotone" className="text-steel" />
                <span className="text-sm font-semibold text-steel-dark dark:text-steel">360° Virtual Tours</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-ink dark:text-canvas">
                Let visitors walk the rooms before they arrive
              </h1>
              <p className="mt-5 text-base text-ink/65 dark:text-canvas/65 leading-relaxed max-w-[48ch]">
                We photograph your property in 360°, link the rooms together and give you one link that opens on any
                phone. Guests, parents and clients look around, move room to room, then get in touch.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticLink
                  href="#demos"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-navy text-white text-sm font-semibold hover:bg-ink transition-colors active:scale-[0.97]"
                >
                  Try a live demo
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/15">
                    <ArrowRight size={10} weight="bold" />
                  </span>
                </MagneticLink>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-navy/10 dark:bg-white/10 text-navy dark:text-canvas text-sm font-semibold hover:bg-navy/20 dark:hover:bg-white/15 transition-colors active:scale-[0.97]"
                >
                  Request a quote
                </Link>
              </div>
            </div>
            <div className="w-full md:w-[26rem] shrink-0">
              <div className="relative h-72 md:h-80 rounded-[calc(var(--radius-panel)-4px)] overflow-hidden bg-ink">
                <PanoramaBackdrop panorama={hero.panorama} yaw={hero.yaw} className="absolute inset-0" />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-ink/50 dark:text-canvas/50">
                <HandGrabbing size={14} weight="duotone" /> A live sample suite. Drag to look around.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Problem statement */}
        <Reveal>
          <GlassTiltCard className="px-8 py-10 md:px-12 max-w-3xl" maxTilt={4}>
            <h2 className="text-xl font-semibold tracking-tight text-ink dark:text-canvas mb-3">
              Photos show a corner. A tour shows the whole place.
            </h2>
            <p className="text-sm text-ink/65 dark:text-canvas/65 leading-relaxed max-w-[52ch]">
              A parent choosing a hostel from another city, a guest comparing hotels, a client booking a meeting room:
              they all want to know what it is really like before they commit. A 360° tour answers that without a
              visit, so the people who do come are already sure.
            </p>
          </GlassTiltCard>
        </Reveal>

        {/* Demos */}
        <section id="demos" className="scroll-mt-28">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-canvas mb-2 pl-1">Live demos</h2>
            <p className="text-sm text-ink/55 dark:text-canvas/55 mb-6 pl-1 max-w-[60ch]">
              Six sample tours. They use free-licensed sample photos (credits below), not client properties.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tours.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 0.07}>
                <GlassTiltCard className="group h-full" maxTilt={4}>
                  <Link href={`/products/tours/${t.id}`} className="flex flex-col h-full">
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={coverScene(t).panorama}
                        alt=""
                        width={640}
                        height={320}
                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink/70 backdrop-blur-sm text-canvas text-xs font-semibold">
                        <Cube size={12} weight="bold" /> 360°
                      </span>
                    </div>
                    <div className="flex flex-col flex-1 p-6 gap-2">
                      <h3 className="text-base font-semibold text-ink dark:text-canvas">{t.title}</h3>
                      <p className="text-sm text-ink/60 dark:text-canvas/60 leading-relaxed">{t.summary}</p>
                      <div className="flex items-center justify-between mt-auto pt-3">
                        <span className="text-xs text-ink/40 dark:text-canvas/40">{t.scenes.length} scenes</span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-dark dark:text-steel group-hover:gap-3 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          Open tour <ArrowRight size={14} weight="bold" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </GlassTiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Features */}
        <Reveal>
          <GlassTiltCard className="px-8 py-12 md:px-12" maxTilt={2}>
            <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-canvas mb-10">
              A tour that works where your visitors are
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <div key={title} className="group flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 cursor-default">
                  <Icon size={24} weight="duotone" className="text-steel shrink-0 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-sm font-semibold text-ink dark:text-canvas">{title}</h3>
                  <p className="text-sm text-ink/60 dark:text-canvas/60 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </GlassTiltCard>
        </Reveal>

        {/* How it works */}
        <Reveal>
          <GlassTiltCard className="px-8 py-12 md:px-12" maxTilt={2}>
            <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-canvas mb-10">From site visit to live link</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" role="list">
              {STEPS.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-steel/15 text-steel-dark dark:text-steel text-sm font-semibold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={20} weight="duotone" className="text-steel" />
                  </div>
                  <h3 className="text-sm font-semibold text-ink dark:text-canvas">{title}</h3>
                  <p className="text-sm text-ink/60 dark:text-canvas/60 leading-relaxed">{body}</p>
                </li>
              ))}
            </ol>
          </GlassTiltCard>
        </Reveal>

        {/* Packages */}
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-canvas mb-6 pl-1">Packages</h2>
          <GlassTiltCard className="px-6 py-8 md:px-8" maxTilt={1}>
            <div className="mb-8 p-4 rounded-lg bg-navy/5 dark:bg-white/5 border border-navy/10 dark:border-white/10 text-xs text-ink/75 dark:text-canvas/75">
              <span className="font-semibold text-steel-dark dark:text-steel mr-1">Priced per property.</span>
              The quote depends on the number of scenes and travel to the site. Tell us the property type and roughly how many rooms.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PACKAGES.map(({ tier, size, use, popular, features }) => (
                <div
                  key={tier}
                  className={`flex flex-col rounded-[calc(var(--radius-panel)-4px)] p-6 gap-5 glass-interactive transition-transform duration-300 hover:scale-[1.015] ${
                    popular
                      ? "bg-navy/10 dark:bg-steel/10 border border-steel/40 shadow-[0_0_0_1px_rgba(110,151,192,0.3),inset_0_1px_0_rgba(255,255,255,0.15)] scale-[1.02]"
                      : "bg-white/20 dark:bg-white/5 border border-white/25 dark:border-white/10"
                  }`}
                >
                  {popular && (
                    <span className="inline-flex self-start px-2.5 py-1 rounded-full bg-steel/20 text-steel-dark dark:text-steel text-xs font-semibold">
                      Most chosen
                    </span>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-ink/50 dark:text-canvas/50">{tier}</p>
                    <p className="text-2xl font-bold tracking-tight text-ink dark:text-canvas mt-1">{size}</p>
                  </div>
                  <p className="text-xs text-ink/65 dark:text-canvas/65 leading-relaxed">{use}</p>
                  <ul className="flex flex-col gap-2 text-sm flex-1">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-ink/70 dark:text-canvas/70">
                        <span className="text-steel mt-0.5 shrink-0">&#10003;</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center justify-center py-2.5 px-4 rounded-full text-sm font-semibold transition-colors active:scale-[0.97] ${
                      popular
                        ? "bg-navy text-white hover:bg-ink"
                        : "bg-navy/10 dark:bg-white/10 text-navy dark:text-canvas hover:bg-navy/20 dark:hover:bg-white/15"
                    }`}
                  >
                    Request a quote
                  </Link>
                </div>
              ))}
            </div>
          </GlassTiltCard>
        </Reveal>

        {/* FAQ */}
        <Reveal>
          <GlassTiltCard className="px-8 py-10 md:px-12" maxTilt={1}>
            <h2 className="text-2xl font-semibold tracking-tight text-ink dark:text-canvas mb-6">Common questions</h2>
            <div className="flex flex-col">
              {FAQS.map(({ q, a }) => (
                <details key={q} className="group border-b border-ink/10 dark:border-canvas/10 py-4 last:border-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink dark:text-canvas [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="text-steel text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-ink/60 dark:text-canvas/60 leading-relaxed max-w-[60ch]">{a}</p>
                </details>
              ))}
            </div>
          </GlassTiltCard>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <GlassTiltCard className="px-8 py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-5" maxTilt={2} bezel>
            <div>
              <h2 className="text-xl font-semibold text-ink dark:text-canvas">Show your property the way visitors will experience it</h2>
              <p className="mt-1 text-sm text-ink/60 dark:text-canvas/60">
                Tell us the property type and roughly how many rooms. We reply with a quote.
              </p>
            </div>
            <MagneticLink
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-navy text-white text-sm font-semibold hover:bg-ink transition-colors active:scale-[0.97]"
            >
              Get in touch
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/15">
                <ArrowUpRight size={10} weight="bold" />
              </span>
            </MagneticLink>
          </GlassTiltCard>
        </Reveal>

        {/* Credits for the sample photos (CC BY requires attribution) */}
        <details className="px-1 text-xs text-ink/50 dark:text-canvas/50">
          <summary className="cursor-pointer font-semibold">Sample photo credits</summary>
          <ul className="mt-3 grid sm:grid-cols-2 gap-x-8 gap-y-1">
            {Object.values(credits).map((c) => (
              <li key={c.source}>
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-steel-dark dark:text-steel hover:underline">
                  {c.title}
                </a>{" "}
                by {c.author},{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
