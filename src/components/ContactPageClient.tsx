"use client";

import { flushSync } from "react-dom";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { fullAddress, site, telHref } from "@/content/site";

type Props = { initialCorporate: boolean };

function readCorporateFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("type") === "corporate";
}

export function ContactPageClient({ initialCorporate }: Props) {
  const t = useTranslations("ContactPage");
  const [corporate, setCorporate] = useState(initialCorporate);

  // Keep state in sync with browser back/forward navigation.
  useEffect(() => {
    const onPopState = () => setCorporate(readCorporateFromUrl());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const switchTo = useCallback((next: boolean) => {
    if (next === corporate) return;
    const update = () => {
      flushSync(() => setCorporate(next));
      const url = next ? "/contact?type=corporate" : "/contact";
      window.history.replaceState(null, "", url);
    };
    if (
      typeof document !== "undefined" &&
      typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === "function"
    ) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(update);
    } else {
      update();
    }
  }, [corporate]);

  return (
    <>
      <section className="page-hero page-hero--art">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/therapy-poster.jpg?v=20261226" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">{corporate ? t("corporateEyebrow") : t("generalEyebrow")}</span>
        <h1>
          {t.rich(corporate ? "corporateTitle" : "generalTitle", {
            em: (chunks) => <em>{chunks}</em>
          })}
        </h1>
        <p>{corporate ? t("corporateLead") : t("generalLead")}</p>
      </section>

      <section className="contact-layout section-pad">
        <div className="contact-details">
          <nav className="contact-switch" aria-label={t("enquiryType")}>
            <button
              type="button"
              className="contact-switch-btn"
              aria-current={corporate ? undefined : "page"}
              aria-pressed={!corporate}
              onClick={() => switchTo(false)}
            >
              {t("individualsFamilies")}
            </button>
            <button
              type="button"
              className="contact-switch-btn"
              aria-current={corporate ? "page" : undefined}
              aria-pressed={corporate}
              onClick={() => switchTo(true)}
            >
              {t("organisations")}
            </button>
          </nav>

          <h2>{corporate ? t("speakToEap") : t("gladToHear")}</h2>
          <p>{t("contactIntro")}</p>

          <ul className="contact-list">
            <li className="contact-row">
              <MapPin size={18} aria-hidden="true" />
              <span>
                <strong>{t("visit")}</strong>
                {fullAddress}
              </span>
            </li>
            {site.phones.map((phone) => (
              <li className="contact-row" key={phone}>
                <Phone size={18} aria-hidden="true" />
                <span>
                  <strong>{t("call")}</strong>
                  <a href={telHref(phone)}><bdi dir="ltr">{phone}</bdi></a>
                </span>
              </li>
            ))}
            <li className="contact-row">
              <Mail size={18} aria-hidden="true" />
              <span>
                <strong>{t("email")}</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </span>
            </li>
            <li className="contact-row">
              <Clock size={18} aria-hidden="true" />
              <span>
                <strong>{t("openingHours")}</strong>
                <table className="hours-table">
                  <caption className="sr-only">{t("hoursCaption")}</caption>
                  <tbody>
                    {[t("weekdays"), t("weekends")].map((days, index) => (
                      <tr key={days}>
                        <th scope="row">{days}</th>
                        <td>{index === 0 ? t("weekdayTime") : t("weekendTime")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </span>
            </li>
          </ul>
        </div>

        <div className="conversation-panel conversation-panel--art">
          <div className="conversation-panel-art" aria-hidden="true" />
          <div className="conversation-panel-body">
            <span className="eyebrow">{t("sendMessage")}</span>
            <h2>{t("howCanWeHelp")}</h2>
            <p>{corporate ? t("corporateMessage") : t("generalMessage")}</p>
            <ConversationButton
              mode="enquiry"
              interest={corporate ? "Corporate EAP" : undefined}
              organisation={corporate}
              ariaLabel={corporate ? t("startCorporateEnquiry") : t("startGeneralEnquiry")}
            />
            <p className="small-note">
              {t("teamReplies")}
            </p>
          </div>
        </div>
      </section>

      <div className="crisis-band">
        <CrisisNotice />
      </div>

      <section className="closing-cta closing-cta--art">
        <div className="closing-cta-art" aria-hidden="true">
          <Image src="/images/children.jpg?v=20261226" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1551px) 58vw, 900px" />
        </div>
        <span className="eyebrow">{t("appointmentEyebrow")}</span>
        <h2>{t("appointmentTitle")}</h2>
        <p>{t("appointmentText")}</p>
        <ConversationButton ariaLabel={t("appointmentAria")} />
      </section>
    </>
  );
}
