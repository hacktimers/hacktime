"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  {
    name: "About",
    items: [
      { name: "Our Philosophy", href: "/philosophy" },
      { name: "Team", href: "/team" },
      { name: "Webring", href: "https://webring.taruncodesfr.workers.dev/" },
    ],
  },
  {
    name: "Resources",
    items: [
      { name: "Blog", href: "#" },
      { name: "Code of Conduct", href: "#" },
    ],
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDesktopDropdown, setActiveDesktopDropdown] = useState<
    string | null
  >(null);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<
    string | null
  >(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDesktopDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMobileDropdown = (name: string) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
  };

  const closeAll = () => {
    setIsOpen(false);
    setActiveDesktopDropdown(null);
    setActiveMobileDropdown(null);
  };

  const NavItem = ({ href, onClick, className, children }: any) => {
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed md:absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:py-6 sm:px-10 bg-[var(--background)]/80 backdrop-blur-md md:bg-transparent md:backdrop-blur-none transition-all duration-300"
      >
        <div className="flex flex-1 items-center">
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center gap-2 transition hover:opacity-80"
          >
            <Image
              src="/assets/stickers/hacktime_sticker.png"
              alt="Hacktime Logo"
              width={200}
              height={50}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        <div className="hidden items-center gap-8 md:flex font-[family-name:var(--font-phantom)] text-base font-medium text-white/90">
          {NAV_LINKS.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => setActiveDesktopDropdown(link.name)}
              onMouseLeave={() => setActiveDesktopDropdown(null)}
            >
              <button className="flex items-center gap-1.5 transition hover:text-white py-2">
                {link.name}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-200 ${activeDesktopDropdown === link.name ? "rotate-180" : ""}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className={`absolute top-full left-0 right-0 flex justify-center pt-4 transition-all duration-300 ease-out ${activeDesktopDropdown === link.name ? "opacity-100 translate-y-0 visible pointer-events-auto" : "opacity-0 -translate-y-2 invisible pointer-events-none"}`}
              >
                <div className="flex w-56 flex-col gap-1 rounded-2xl border border-white/10 bg-[var(--background)]/95 p-2 backdrop-blur-xl shadow-2xl">
                  {link.items.map((item) => (
                    <NavItem
                      key={item.name}
                      href={item.href}
                      onClick={closeAll}
                      className="rounded-xl px-4 py-2.5 text-sm hover:bg-white/10 transition"
                    >
                      {item.name}
                    </NavItem>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex md:hidden relative z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white"
            aria-label="Toggle menu"
          >
            <div className="flex h-6 w-6 flex-col justify-center gap-1.5">
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col bg-[var(--background)]/95 backdrop-blur-xl transition-all duration-300 md:hidden ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        <div className="absolute top-4 left-6">
          <Link href="/" onClick={closeAll}>
            <Image
              src="/assets/stickers/hacktime_sticker.png"
              alt="Hacktime Logo"
              width={200}
              height={50}
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="flex h-full flex-col items-center justify-center gap-8 font-[family-name:var(--font-phantom)] text-2xl font-medium text-white">
          <div
            className={`flex flex-col items-center gap-6 transition-all duration-500 delay-100 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            {NAV_LINKS.map((link) => (
              <div key={link.name} className="flex flex-col items-center gap-2">
                <button
                  onClick={() => toggleMobileDropdown(link.name)}
                  className="flex flex-col items-center gap-2"
                >
                  {link.name}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform ${activeMobileDropdown === link.name ? "rotate-180" : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${activeMobileDropdown === link.name ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden flex flex-col items-center gap-4 text-lg text-white/70 pb-2">
                    {link.items.map((item) => (
                      <NavItem
                        key={item.name}
                        href={item.href}
                        onClick={closeAll}
                      >
                        {item.name}
                      </NavItem>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
