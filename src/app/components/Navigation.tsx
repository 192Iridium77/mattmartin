"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navSections } from "../content/sections";

function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-ochre/30 bg-steel-deep shadow-[0_12px_28px_rgba(0,0,0,0.45),0_2px_0_rgba(201,166,107,0.18)]">
      <div className="flex h-14 items-center justify-between px-4 md:h-20 md:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-parchment transition"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/mattmartinlogo.png"
            alt="Matt Martin"
            className="h-8 w-8 object-contain md:h-10 md:w-10"
          />
          <span className="flex flex-col items-start">
            <span className="font-display text-lg font-semibold tracking-wide text-parchment transition group-hover:text-ochre md:text-xl">
              Matt Martin
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-ochre/80 md:block">
              Human first
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-x-6 md:flex lg:gap-x-8">
          {navSections.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-xs uppercase tracking-[0.16em] text-parchment/60 transition hover:text-ochre"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/#work"
            className="bg-crimson px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-parchment transition hover:bg-crimson-bright"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/#work"
            className="bg-crimson px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-parchment transition hover:bg-crimson-bright"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center text-parchment"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`absolute h-0.5 w-5 bg-ochre transition duration-300 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-ochre transition duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-ochre transition duration-300 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          aria-label="Close menu"
          className={`fixed inset-0 top-14 bg-steel-deep/70 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        <div
          className={`absolute left-0 right-0 top-full origin-top border-b border-ochre/20 bg-steel-deep/95 px-6 pb-8 pl-8 pt-4 shadow-2xl backdrop-blur-md transition duration-300 ${
            open
              ? "translate-y-0 scale-y-100 opacity-100"
              : "-translate-y-2 scale-y-95 opacity-0"
          }`}
        >
          <ul className="flex list-none flex-col gap-1 p-0">
            {navSections.map(({ href, label }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={href} className="list-none">
                  <Link
                    href={href}
                    className={`block py-3.5 text-xs uppercase tracking-[0.16em] transition ${
                      isActive
                        ? "text-ochre"
                        : "text-parchment/60 hover:text-ochre"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="list-none pt-3">
              <Link
                href="/#work"
                className="inline-flex bg-crimson px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-parchment transition hover:bg-crimson-bright"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
