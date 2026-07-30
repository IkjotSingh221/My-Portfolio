import { useEffect, useRef, useState } from "react";
import { DownloadSimple, Eye, List } from "@phosphor-icons/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ResumeModal } from "./ResumeModal";
import { RESUME_URL } from "../data/portfolio";

const LINKS = [
  { label: "Index", href: "#top" },
  { label: "Ethos", href: "#manifesto" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  // Set when the resume is opened from the mobile menu, so the closing menu
  // doesn't pull focus back to its trigger and away from the dialog.
  const openingResume = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-obsidian/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="font-display text-xl tracking-tight leading-none"
        >
          IKJOT<span className="text-signal">.</span>SINGH
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="relative hover:text-white transition-colors duration-200 group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-signal transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center border border-white/25 divide-x divide-white/25 hover:border-signal transition-colors duration-200">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              data-testid="resume-view-btn"
              title="View resume"
              className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] hover:bg-signal hover:text-obsidian transition-colors duration-200"
            >
              <Eye size={15} weight="bold" /> Resume
            </button>
            <a
              href={RESUME_URL}
              download
              data-testid="resume-download-btn"
              title="Download resume"
              aria-label="Download resume"
              className="inline-flex items-center px-3 py-2 hover:bg-signal hover:text-obsidian transition-colors duration-200"
            >
              <DownloadSimple size={15} weight="bold" />
            </a>
          </div>

          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  data-testid="mobile-menu-trigger"
                  className="inline-flex items-center justify-center border border-white/25 p-2"
                  aria-label="Open menu"
                >
                  <List size={20} weight="bold" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                onCloseAutoFocus={(e) => {
                  if (openingResume.current) {
                    e.preventDefault();
                    openingResume.current = false;
                  }
                }}
                className="bg-obsidian border border-white/15 rounded-none font-mono text-xs uppercase tracking-[0.15em] min-w-[180px]"
              >
                {LINKS.map((l) => (
                  <DropdownMenuItem key={l.href} asChild className="rounded-none focus:bg-signal focus:text-obsidian cursor-pointer">
                    <a href={l.href} data-testid={`mobile-nav-${l.label.toLowerCase()}`}>{l.label}</a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem
                  data-testid="mobile-resume-view"
                  onSelect={() => {
                    openingResume.current = true;
                    setResumeOpen(true);
                  }}
                  className="rounded-none focus:bg-signal focus:text-obsidian cursor-pointer"
                >
                  View Resume
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-none focus:bg-signal focus:text-obsidian cursor-pointer">
                  <a href={RESUME_URL} download data-testid="mobile-resume-download">
                    Download Resume ↓
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </header>
  );
};