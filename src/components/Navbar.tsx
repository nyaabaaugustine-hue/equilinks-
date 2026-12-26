"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { navGroups, navLinks, serviceMenu } from "@/content/navigation";
import { site, telHref } from "@/content/site";
import { useScrollLock } from "@/hooks/useScrollLock";

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("Navigation");
  const common = useTranslations("Common");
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
        return;
      }

      // The panel covers the page, so Tab must not reach the content behind it.
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // A menu that closes on navigation would otherwise leave focus on the body,
  // so a keyboard or screen-reader user has no idea where they landed.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      const active = document.activeElement;
      const lost = !active || active === document.body || active === document.documentElement;
      if (lost || panelRef.current?.contains(active)) toggleRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label={common("homeAria")}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-copy">
            <strong>equilinks</strong>
            <small>COUNSELLING &amp; PSYCHOLOGICAL SERVICES</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={common("mainNavigation")}>
          <ul>
            {navLinks.map((link) =>
              link.href === "/services" ? (
                <li key={link.href} className="has-menu">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={isActive(link.href) ? "is-active" : undefined}
                  >
                    {t(link.label)}
                    <ChevronDown size={13} aria-hidden="true" />
                  </Link>
                  <div className="nav-menu">
                    <span className="nav-menu-label">{common("supportPathways")}</span>
                    <ul>
                      {serviceMenu.map((service) => (
                        <li key={service.href}>
                          <Link href={service.href}>{common(service.translationKey)}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href="/services" className="nav-menu-all">
                      {common("comparePathways")} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={isActive(link.href) ? "is-active" : undefined}
                  >
                    {t(link.label)}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <LanguageSwitcher />
        <ConversationButton className="nav-cta button-premium" />

        <button
          ref={toggleRef}
          type="button"
          className="mobile-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? common("closeMenu") : common("openMenu")}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" ref={panelRef} className="mobile-nav" aria-label={common("mobileNavigation")}>
          {navGroups.map((group) => (
            <div className="mobile-nav-group" key={group.label}>
              <span className="mobile-nav-label">{t(group.label)}</span>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={isActive(link.href) ? "is-active" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <ul>
            <li className="mobile-nav-call">
              <a href={telHref(site.phones[0])} onClick={() => setOpen(false)}>
                <Phone size={16} aria-hidden="true" /> {common("call")} {site.phones[0]}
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
