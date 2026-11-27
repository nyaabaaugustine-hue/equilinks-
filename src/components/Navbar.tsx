"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { navGroups, navLinks } from "@/content/navigation";
import { site, telHref } from "@/content/site";
import { useScrollLock } from "@/hooks/useScrollLock";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useScrollLock(open);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="Equilinks home">
          <span className="brand-mark" aria-hidden="true">e</span>
          <span className="brand-copy">
            <strong>equilinks</strong>
            <small>COUNSELLING &amp; PSYCHOLOGICAL SERVICES</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={isActive(link.href) ? "is-active" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ConversationButton className="nav-cta button-premium" />

        <button
          ref={toggleRef}
          type="button"
          className="mobile-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" ref={panelRef} className="mobile-nav" aria-label="Mobile navigation">
          {navGroups.map((group) => (
            <div className="mobile-nav-group" key={group.label}>
              <span className="mobile-nav-label">{group.label}</span>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={isActive(link.href) ? "is-active" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <ul>
            <li className="mobile-nav-call">
              <a href={telHref(site.phones[0])} onClick={() => setOpen(false)}>
                <Phone size={16} aria-hidden="true" /> Call {site.phones[0]}
              </a>
            </li>
            <li>
              <ConversationButton
                className="mobile-nav-cta button-premium"
                onBeforeOpen={() => setOpen(false)}
              />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
