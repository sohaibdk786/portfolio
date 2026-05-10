"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import DotModal from "@/components/DotModal";

const NAV_HEIGHT = 56; // px — keep in sync with layout.tsx pt-[56px]

const tabs = [
  { label: "home.tsx",      href: "/",         section: null      },
  { label: "about.md",      href: "/#about",   section: "about"   },
  { label: "projects.json", href: "/work",      section: null      },
  { label: "contact.txt",   href: "/#contact", section: "contact" },
];

type DotKey = "close" | "minimize" | "maximize";

const dots: { color: string; symbol: string; title: string; key: DotKey }[] = [
  { color: "#FF5F57", symbol: "✕", title: "Close",    key: "close"    },
  { color: "#FFBD2E", symbol: "−", title: "Minimise", key: "minimize" },
  { color: "#28C840", symbol: "+", title: "Maximise", key: "maximize" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const [activeDot, setActiveDot] = useState<DotKey | null>(null);

  const locked = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function lockAndSet(section: string | null) {
    setActiveSection(section);
    locked.current = true;
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => { locked.current = false; }, 900);
  }

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const visible = new Set<string>();

    const observers = ["about", "projects", "contact"].map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (locked.current) return;
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
          if (visible.has("contact"))        setActiveSection("contact");
          else if (visible.has("projects")) setActiveSection("projects");
          else if (visible.has("about"))    setActiveSection("about");
          else                              setActiveSection(null);
        },
        {
          rootMargin: `-${NAV_HEIGHT}px 0px -65% 0px`,
          threshold: 0,
        }
      );

      observer.observe(el);
      return observer;
    });

    return () => {
      observers.forEach((o) => o?.disconnect());
      clearTimeout(lockTimer.current);
    };
  }, [pathname]);

  function isActive(href: string, section: string | null): boolean {
    if (href === "/work") return pathname === "/work" || (pathname === "/" && activeSection === "projects");
    if (pathname !== "/") return false;
    if (section) return activeSection === section;
    return activeSection === null;
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#111111] border-b border-[#222222]"
      style={{ height: NAV_HEIGHT }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-stretch h-full">

        {/* MacBook dots */}
        <div className="flex items-center gap-2 pr-5 border-r border-[#222222] shrink-0">
          {dots.map((d) => (
            <button
              key={d.key}
              title={d.title}
              onClick={() => setActiveDot(d.key)}
              className="relative w-3.5 h-3.5 rounded-full flex items-center justify-center group cursor-pointer focus:outline-none"
              style={{ backgroundColor: d.color }}
            >
              <span className="absolute opacity-0 group-hover:opacity-100 text-[8px] font-black text-black/70 transition-opacity select-none leading-none">
                {d.symbol}
              </span>
            </button>
          ))}
        </div>

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 px-5 border-r border-[#222222] shrink-0 hover:bg-[#181818] transition-colors"
          onClick={() => { lockAndSet(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          <span className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white text-xs font-bold select-none">
            S
          </span>
          <span className="text-sm text-white font-medium hidden sm:block tracking-tight">
            sohaib nasir
          </span>
        </Link>

        {/* File tabs — desktop */}
        <div className="hidden md:flex items-stretch flex-1">
          {tabs.map((tab) => {
            const active = isActive(tab.href, tab.section);
            return (
              <Link
                key={tab.label}
                href={tab.href}
                onClick={() => { if (tab.href !== "/work") lockAndSet(tab.section); if (tab.href === "/" && tab.section === null) window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`relative flex items-center px-5 text-xs font-mono border-r border-[#222222] transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[#1a1a1a] text-white"
                    : "text-[#555555] hover:text-[#aaaaaa] hover:bg-[#161616]"
                }`}
              >
                {active && (
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-[#4ade80]" />
                )}
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* CV button + mobile hamburger */}
        <div className="ml-auto flex items-center gap-3 pl-5">
          <a
            href="/cv.pdf"
            download="Sohaib_Nasir_CV.pdf"
            className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-semibold bg-[#4ade80] text-black px-3.5 py-2 rounded hover:bg-[#22c55e] transition-colors"
          >
            ↓ CV.pdf
          </a>
          <button
            className="md:hidden p-1.5 text-[#555555] hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Dot modals */}
      <DotModal dotKey={activeDot} onClose={() => setActiveDot(null)} />

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[#222222] bg-[#111111]">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href}
              className="block px-5 py-3.5 text-xs font-mono text-[#888888] hover:text-white hover:bg-[#181818] transition-colors border-b border-[#1a1a1a]"
              onClick={() => { setOpen(false); if (tab.href !== "/work") lockAndSet(tab.section); if (tab.href === "/" && tab.section === null) window.scrollTo({ top: 0, behavior: "smooth" }); }}
            >
              {tab.label}
            </Link>
          ))}
          <a
            href="/cv.pdf"
            download="Sohaib_Nasir_CV.pdf"
            className="block px-5 py-3.5 text-xs font-mono font-semibold text-[#4ade80] hover:bg-[#181818] transition-colors"
            onClick={() => setOpen(false)}
          >
            ↓ CV.pdf
          </a>
        </div>
      )}

    </nav>
  );
}
