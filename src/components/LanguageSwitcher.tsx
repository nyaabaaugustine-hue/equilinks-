"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { ChevronDown } from "lucide-react";

const languages = [
  { code: "en", name: "English", flag: "gb" },
  { code: "fr", name: "Français", flag: "fr" },
  { code: "es", name: "Español", flag: "es" },
  { code: "de", name: "Deutsch", flag: "de" },
  { code: "ar", name: "العربية", flag: "sa" }
] as const;

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("LanguageSwitcher");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();
  const selectedIndex = Math.max(
    0,
    languages.findIndex((language) => language.code === locale)
  );
  const selectedLanguage = languages[selectedIndex];

  useEffect(() => {
    if (!isOpen) return;

    optionRefs.current[selectedIndex]?.focus();

    const closeOnOutsidePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
  }, [isOpen, selectedIndex]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const selectLanguage = (language: (typeof languages)[number]) => {
    setIsOpen(false);
    triggerRef.current?.focus();

    if (language.code !== locale) {
      router.replace(pathname, { locale: language.code });
    }
  };

  const handleOptionKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = (index + 1) % languages.length;
        break;
      case "ArrowUp":
        nextIndex = (index - 1 + languages.length) % languages.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = languages.length - 1;
        break;
      case "Escape":
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      case "Tab":
        setIsOpen(false);
        return;
      default:
        return;
    }

    event.preventDefault();
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="language-switcher" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="language-switcher-trigger"
        aria-label={`${t("label")}: ${selectedLanguage.name}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <span className={`fi fi-${selectedLanguage.flag} language-switcher-flag`} aria-hidden="true" />
        <span className="language-switcher-name" lang={selectedLanguage.code}>
          {selectedLanguage.name}
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      <div
        id={menuId}
        className={`language-switcher-menu${isOpen ? " is-open" : ""}`}
        role="menu"
        aria-label={t("label")}
        aria-hidden={!isOpen}
        dir={locale === "ar" ? "rtl" : "ltr"}
        inert={!isOpen}
      >
        {languages.map((language, index) => (
          <button
            key={language.code}
            ref={(element) => {
              optionRefs.current[index] = element;
            }}
            type="button"
            className={`language-switcher-option${language.code === locale ? " is-selected" : ""}`}
            role="menuitemradio"
            aria-checked={language.code === locale}
            tabIndex={-1}
            lang={language.code}
            onClick={() => selectLanguage(language)}
            onKeyDown={(event) => handleOptionKeyDown(event, index)}
          >
            <span className={`fi fi-${language.flag} language-switcher-flag`} aria-hidden="true" />
            <span>{language.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
