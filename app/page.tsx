import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import SectionLabel from "@/components/SectionLabel";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects, skills, experience } from "@/lib/data";

function Chip({ label }: { label: string }) {
  return (
    <span className="inline-block border border-[#2a2a2a] text-[#9ca3af] text-[11px] px-2.5 py-1 rounded-full">
      {label}
    </span>
  );
}

/* ── Page ─────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-20">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10">

          {/* Left — text */}
          <div className="flex-1 max-w-xl">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
              <span className="text-[11px] font-mono text-[#4ade80] tracking-widest uppercase">
                Available for hire
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-none tracking-tight mb-5">
              Sohaib Nasir.
            </h1>

            <p className="text-white text-sm font-mono tracking-wide mb-2">
              Embedded AI · Robotics · Computer Vision
            </p>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              Where AI meets the circuit board. ESP32, Raspberry Pi,
              <br />
              Python. MSc AI & Data Science, University of Hull, 2026.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/work"
                className="bg-[#4ade80] text-black text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#22c55e] transition-colors"
              >
                View work →
              </Link>
              <a
                href="#contact"
                className="border border-[#2a2a2a] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:border-[#3a3a3a] hover:bg-[#111111] transition-colors"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Right — photo */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-white relative ring-1 ring-[#2a2a2a]">
              <Image
                src="/sohaib.png"
                alt="Sohaib Nasir"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════
          ABOUT  (#about anchor)
      ════════════════════════════════ */}
      <section id="about" className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12">

            {/* Bio */}
            <div>
              <SectionLabel text="About & Education" />
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">
                The curiosity came before the code. I grew up taking things apart to see the circuit board inside.
                Never quite understanding what I was looking at, but wanting to.
                I picked up Python in 2020, first year of my BS in AI at Islamia University in Bahawalpur.
                For a while it was pure software. But once I realised I could control microcontrollers with code,
                the childhood thing clicked into place. The software was interesting.
                The software talking to hardware was something else.
              </p>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">
                The real shift was a line-following robot I built from scratch. Not a kit.
                I sourced the motors, wired the servos, hooked up ultrasonic sensors, wrote the logic,
                and watched it follow a line on the floor. After that came a door lock system.
                ESP32, a relay controller, a Blynk server, and a small app I built myself.
                Four-digit pin authentication. It&apos;s still unlocking the front door at my family&apos;s
                house in Pakistan. That was more than a year ago and nobody&apos;s had to touch it.
              </p>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">
                Then I moved to London for my MSc and took work repairing phones and laptops —
                any board that runs on power, basically. Charging ICs, logic board diagnosis,
                component-level replacement under a microscope. When you&apos;ve spent hours diagnosing
                why a board won&apos;t take charge, you stop being afraid of schematics.
              </p>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">
                Now I&apos;m finishing my MSc thesis at the University of Hull — large-scale traffic sign
                recognition on GTSRB and Mapillary Vistas. It&apos;s computer vision research, but the question
                I keep coming back to is the same one from the line-following robot: how does this work
                in the real world, on a real device?
              </p>
              <p className="text-white text-sm leading-relaxed mb-6">
                If you&apos;re building something that runs on real hardware, I&apos;d like to help.
              </p>
              <div className="flex gap-5">
                <a
                  href="https://github.com/sohaibdk786"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#6b7280] hover:text-[#4ade80] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/sohaibnasir786/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#6b7280] hover:text-[#4ade80] transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Education cards */}
            <div className="space-y-4 pt-6">
              <div className="bg-[#0f0f0f] border border-[#1e1e1e] rounded-lg p-5 hover:border-[#2a2a2a] transition-colors">
                <p className="text-white text-sm font-semibold mb-1">
                  MSc Artificial Intelligence &amp; Data Science
                </p>
                <p className="text-[#4ade80] text-[11px] font-mono mb-3">
                  University of Hull · London Campus · Jul &apos;26
                </p>
                <div className="space-y-1 mb-3">
                  {[
                    "Applied Artificial Intelligence",
                    "Big Data & Data Mining",
                    "Programming for AI & Data Science",
                    "Understanding AI",
                  ].map((m) => (
                    <p key={m} className="text-[#6b7280] text-xs">{m}</p>
                  ))}
                </div>
                <div className="border-t border-[#1e1e1e] pt-3 space-y-1.5">
                  <p className="text-[11px] font-mono text-[#4ade80] uppercase tracking-widest mb-1">Projects</p>
                  <p className="text-[#6b7280] text-xs">Research Project (Thesis) <span className="text-[#4b5563]">— MSc Final Year</span></p>
                </div>
              </div>

              <div className="bg-[#0f0f0f] border border-[#1e1e1e] rounded-lg p-5 hover:border-[#2a2a2a] transition-colors">
                <p className="text-white text-sm font-semibold mb-1">
                  BS Artificial Intelligence
                </p>
                <p className="text-[#4ade80] text-[11px] font-mono mb-3">
                  Islamia University of Bahawalpur · 2020 – 2024
                </p>
                <div className="space-y-1 mb-3">
                  {[
                    "Digital Logic Design",
                    "Programming for Artificial Intelligence",
                    "Artificial Neural Networks",
                    "Machine Learning · Deep Learning",
                    "Computer Vision",
                    "Natural Language Processing",
                  ].map((m) => (
                    <p key={m} className="text-[#6b7280] text-xs">{m}</p>
                  ))}
                </div>
                <div className="border-t border-[#1e1e1e] pt-3 space-y-1.5">
                  <p className="text-[11px] font-mono text-[#4ade80] uppercase tracking-widest mb-1">Projects</p>
                  <p className="text-[#6b7280] text-xs">Line Following Robot <span className="text-[#4b5563]">— Sem 4</span></p>
                  <p className="text-[#6b7280] text-xs">Traffic Light Violation E-Voucher Generator <span className="text-[#4b5563]">— Final Year Project</span></p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SKILLS
      ════════════════════════════════ */}
      <section className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <SectionLabel text="Skills" />
          <div className="space-y-4">
            {skills.map((group) => (
              <div key={group.label} className="flex flex-wrap items-start gap-x-6 gap-y-2">
                <span className="text-[11px] font-mono text-[#4b5563] w-28 shrink-0 pt-1">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item} label={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          EXPERIENCE
      ════════════════════════════════ */}
      <section className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <SectionLabel text="Experience" />
          <div className="space-y-8">
            {experience.map((job) => (
              <div key={job.period} className="flex flex-col sm:flex-row sm:gap-8 gap-1">
                <span className="text-[11px] font-mono text-[#4b5563] sm:w-48 shrink-0 pt-0.5">
                  {job.period}
                </span>
                <div>
                  <p className="text-sm text-white font-medium">
                    {job.role}
                    <span className="text-[#9ca3af] font-normal"> — {job.company}</span>
                    <span className="text-[#4b5563] text-xs ml-2">{job.location}</span>
                  </p>
                  <p className="text-[#6b7280] text-sm mt-1 leading-relaxed">{job.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SELECTED WORK
      ════════════════════════════════ */}
      <section id="projects" className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-end justify-between mb-7">
            <SectionLabel text="Selected Work" />
            <Link
              href="/work"
              className="text-[11px] font-mono text-[#4ade80] hover:text-[#22c55e] transition-colors mb-7"
            >
              6 projects total →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          CONTACT  (#contact anchor)
      ════════════════════════════════ */}
      <section id="contact" className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <SectionLabel text="Contact" />
          <div className="grid md:grid-cols-2 gap-12">

            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Let&apos;s work together.
              </h2>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-7">
                Open to Embedded AI, Robotics Systems, Hardware Bring-up, and
                Field Robotics roles. Based in London — also available remotely.
              </p>
              <div className="space-y-3">
                {[
                  { icon: "✉", label: "sohaibdk786@gmail.com", href: "mailto:sohaibdk786@gmail.com" },
                  { icon: "✆", label: "+44 7424 941855",      href: "https://wa.me/447424941855" },
                  { icon: "⊕", label: "github.com/sohaibdk786", href: "https://github.com/sohaibdk786" },
                  { icon: "⊕", label: "linkedin.com/in/sohaibnasir786", href: "https://www.linkedin.com/in/sohaibnasir786/" },
                ].map(({ icon, label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 text-sm text-[#6b7280] hover:text-[#4ade80] transition-colors"
                  >
                    <span className="text-[#4ade80] font-mono w-4 shrink-0">{icon}</span>
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Form */}
            <ContactForm />

          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FOOTER
      ════════════════════════════════ */}
      <footer className="border-t border-[#1e1e1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-center">
          <span className="text-[11px] font-mono text-[#4b5563]">
            © 2026 sohaib nasir · london, uk
          </span>
        </div>
      </footer>
    </>
  );
}
