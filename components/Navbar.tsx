"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            alt={`${site.name} logo`}
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
            priority
          />
          <div className="leading-tight">
            <p className="text-base font-semibold text-foreground sm:text-lg">
              {site.name}
            </p>
            <p className="hidden text-xs text-muted sm:block">{site.tagline}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => {
            const external = link.href.startsWith("http");
            const active = !external && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-baby-pink text-foreground"
                    : "text-muted hover:bg-baby-pink-soft hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-border bg-baby-pink-soft px-3 py-2 text-sm font-medium text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          className="border-t border-border bg-white px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const external = link.href.startsWith("http");
              const active = !external && pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                      active
                        ? "bg-baby-pink text-foreground"
                        : "text-muted hover:bg-baby-pink-soft"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
