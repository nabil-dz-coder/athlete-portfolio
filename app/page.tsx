"use client";
import Image from "next/image";
import { useMemo } from "react";

export default function HomePage() {
  // Structured data
  const teams = useMemo(
    () => [
      "2025 — Madar Pro Cycling Team (CT) - 🇩🇿",
      "2024 — Terengganu Cycling Team (CT) - 🇲🇾",
      "2023 — Terengganu Polygon Cycling Team (CT) - 🇲🇾",
      "2022 — Terengganu Polygon Cycling Team (CT) - 🇲🇾",
      "2021 — Terengganu Cycling Team (CT) until 30/09 - 🇲🇾",
      "2020 — Terengganu Inc. TSG Cycling Team (CT) - 🇲🇾",
      "2019 — Terengganu Inc. TSG Cycling Team (CT) - 🇲🇾",
      "2018 — Sovac - Natura4Ever (CT) - 🇩🇿",
      "2017 — Team Dimension Data (WT) - 🇿🇦",
      "2016 — Team Dimension Data (WT) - 🇿🇦",
      "2015 — MTN - Qhubeka (PCT) - 🇿🇦",
      "2014 — MTN - Qhubeka (PCT) - 🇿🇦",
      "2013 — MTN - Qhubeka (PCT) - 🇿🇦",
      "2012 — Groupement Sportif Petrolier Algeria (CT) - 🇩🇿",
      "2011 — Groupement Sportif Petrolier Algeria (CT) - 🇩🇿",
    ],
    []
  );

  const topResults = useMemo(
    () => [
      "🥇 African Games ME – Road Race (2019) — Winner",
      "🏆 General Classification — Tour de Langkawi (2015)",
      "🥇 Algerian National Champion (Road Race) — 3x (2018, 2017, 2011)",
      "🥇 Stage Win — Tour de Langkawi (2015)",
      "🥈 2nd — African Continental Championships (ME) Road Race (2016)",
      "🥇 10x Stage Wins — Tour d’Algérie Cycliste (2025, 2024, 2023, 2018, 2011)",
      "🏆 General Classification — Tour of Azerbaijan (2012)",
      "🥇 Algerian National Champion (ME) — Time Trial (2019, 2023)",
      "🏆 1st — Courts Mammouth Classic of Mauritius",
      "🏔️ King of the Mountains Jersey — Tour d’Algérie (2025)",
      "Grand Tours / Classics: Vuelta a España (x2), Paris–Tours (1.HC x2), Abu Dhabi Tour (2.1)",
    ],
    []
  );

  return (
    <main id="top">
      {/* HERO — Tour de France style: yellow stripes and strong contrast */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-neutral-50" />
        {/* Diagonal "Tour de France" stripes */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 w-[60vw] h-[60vw] rotate-[35deg] -z-10"
          style={{
            background:
              "repeating-linear-gradient(135deg, #FFED00 0 18px, #000 18px 22px, #FFED00 22px 40px, transparent 40px 70px)",
            opacity: 0.08,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700">
                <span className="inline-block w-2 h-2 rounded-full bg-[#FFED00]" />
                Olympic Rider — Algeria 🇩🇿
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
                <span className="text-neutral-900">Reguigui</span>{" "}
                <span className="text-[#FFED00] drop-shadow-[0_1px_0_rgba(0,0,0,0.2)]">Youcef</span>
              </h1>
              <p className="mt-5 text-lg text-neutral-700 max-w-prose">
               Nationality: <strong>Algerian</strong>.<br />
                Active with the <strong>  National  Team</strong>  2008–2025. <br />
                <strong>UCI Level 2</strong> Certified Trainer • <br /><strong>Head Educator</strong> • <br />
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Badge>Olympic Rider</Badge>
                <Badge>UCI L2 Coach</Badge>
                <Badge>Head Educator</Badge>
                <Badge>Arabic / French / English</Badge>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#results"
                  className="inline-flex items-center rounded-full px-5 py-3 bg-[#FFED00] text-black font-bold hover:brightness-95 transition shadow-sm"
                >
                  View Results
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full px-5 py-3 border border-neutral-300 hover:border-neutral-900 hover:text-neutral-900 transition"
                >
                  Contact & Socials
                </a>
              </div>
            </div>

            <div className="relative w-full aspect-[4/4] rounded-2xl overflow-hidden shadow-xl ring-1 ring-neutral-200">
              <Image
                src="/youcef.jpg"
                alt="Reguigui Youcef"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 relative">
        <SectionTitle kicker="Profile" title="About Youcef" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <Card>
            <h3 className="font-extrabold text-lg mb-3">Identity</h3>
            <ul className="space-y-2 text-neutral-700">
              <li><strong>Full Name:</strong> REGUIGUI YOUCEF</li>
              <li><strong>Date of Birth:</strong> January 9, 1990</li>
              <li><strong>Nationality:</strong> Algeria</li>
            </ul>
          </Card>
          <Card>
            <h3 className="font-extrabold text-lg mb-3">Skills & Languages</h3>
            <ul className="space-y-2 text-neutral-700">
              <li>UCI Level 2 Certificate Trainer</li>
              <li>Head Educator</li>
              <li>Arabic, French, English — spoken & written fluently</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* TEAMS (timeline) */}
      <section id="teams" className="py-20 bg-neutral-50">
        <SectionTitle kicker="Career" title="Teams & Seasons" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="relative border-s border-neutral-300 pl-6">
            {teams.map((t, i) => (
              <li key={i} className="mb-6 ms-4">
                <span className="absolute -left-2 mt-1 w-3 h-3 rounded-full bg-[#FFED00] ring-4 ring-white border border-black" />
                <div className="rounded-xl border border-neutral-200 bg-white p-4 hover:shadow-sm transition">
                  <p className="font-semibold">{t}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className="py-20">
        <SectionTitle kicker="Achievements" title="Top Results" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topResults.map((r, i) => (
            <div
              key={i}
              className="rounded-2xl border border-neutral-200 bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition"
            >
              <p className="text-sm leading-relaxed">{r}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="py-20 bg-neutral-50">
        <SectionTitle kicker="Collaborations" title="Contact & Socials" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-neutral-700">
            Sponsorships, conferences, coaching, or media projects — let’s talk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:reguiguiyoucef90@gmail.com"
              className="inline-flex items-center rounded-full px-6 py-3 bg-[#FFED00] text-black font-bold hover:brightness-95 transition"
            >
              Send Email
            </a>
            <a
              href="https://www.instagram.com/reguigui_youcef1/"
              className="inline-flex items-center rounded-full px-6 py-3 border border-neutral-300 hover:border-neutral-900 hover:text-neutral-900 transition"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/youcef.reguigui"
              className="inline-flex items-center rounded-full px-6 py-3 border border-neutral-300 hover:border-neutral-900 hover:text-neutral-900 transition"
            >
              Facebook
            </a>
           
          </div>
        </div>
      </section>
    </main>
  );
}

/* ———————— UI helpers (pure Tailwind)— */
function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-700">
        <span className="inline-block w-2 h-2 rounded-full bg-[#FFED00]" />
        {kicker}
      </div>
      <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
        {title}
      </h2>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 hover:shadow-md transition">
      {children}
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white/70 px-3 py-1 text-xs font-semibold">
      <i className="inline-block w-2 h-2 rounded-full bg-[#FFED00]" />
      {children}
    </span>
  );
}
