"use client";

import { flushSync } from "react-dom";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { fullAddress, site, telHref } from "@/content/site";

type Props = { initialCorporate: boolean };

function readCorporateFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("type") === "corporate";
}

export function ContactPageClient({ initialCorporate }: Props) {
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
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="page-hero page-hero--art">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/therapy-poster.jpg?v=20261226" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">{corporate ? "For organisations" : "Get in touch"}</span>
        <h1>{corporate ? <>Workplace wellbeing, <em>discussed.</em></> : <>Start with a <em>conversation.</em></>}</h1>
        <p>
          {corporate
            ? "Tell us about your organisation and the support you are exploring. The team will respond with the next practical step."
            : "Contact Equilinks to ask about services, appointments or workplace wellbeing enquiries."}
        </p>
      </section>

      <section className="contact-layout section-pad">
        <div className="contact-details">
          <nav className="contact-switch" aria-label="Enquiry type">
            <button
              type="button"
              className="contact-switch-btn"
              aria-current={corporate ? undefined : "page"}
              aria-pressed={!corporate}
              onClick={() => switchTo(false)}
            >
              Individuals &amp; families
            </button>
            <button
              type="button"
              className="contact-switch-btn"
              aria-current={corporate ? "page" : undefined}
              aria-pressed={corporate}
              onClick={() => switchTo(true)}
            >
              For organisations
            </button>
          </nav>

          <h2>{corporate ? "Speak to the EAP team." : "We would be glad to hear from you."}</h2>
          <p>
            Choose the contact method that feels most comfortable. Please avoid sending private clinical details
            through ordinary email or messaging.
          </p>

          <ul className="contact-list">
            <li className="contact-row">
              <MapPin size={18} aria-hidden="true" />
              <span>
                <strong>Visit</strong>
                {fullAddress}
              </span>
            </li>
            {site.phones.map((phone) => (
              <li className="contact-row" key={phone}>
                <Phone size={18} aria-hidden="true" />
                <span>
                  <strong>Call</strong>
                  <a href={telHref(phone)}>{phone}</a>
                </span>
              </li>
            ))}
            <li className="contact-row">
              <Mail size={18} aria-hidden="true" />
              <span>
                <strong>Email</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </span>
            </li>
            <li className="contact-row">
              <Clock size={18} aria-hidden="true" />
              <span>
                <strong>Opening hours</strong>
                <table className="hours-table">
                  <caption className="sr-only">Equilinks opening hours</caption>
                  <tbody>
                    {site.hours.map((row) => (
                      <tr key={row.days}>
                        <th scope="row">{row.days}</th>
                        <td>{row.time}</td>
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
            <span className="eyebrow">Send a message</span>
            <h2>How can we help?</h2>
            <p>
              {corporate
                ? "Open a private enquiry form with corporate details ready for you. Share aggregate information only — please do not include individual employee details."
                : "Open a private enquiry form and tell us, in general terms, what you would like to ask. Please avoid sending clinical details through ordinary messages."}
            </p>
            <ConversationButton
              mode="enquiry"
              interest={corporate ? "Corporate EAP" : undefined}
              organisation={corporate}
              ariaLabel={corporate ? "Start a corporate enquiry" : "Start a general enquiry conversation"}
            />
            <p className="small-note">
              The team replies during opening hours. The form can switch to an appointment request if that is what you
              need.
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
        <span className="eyebrow">Ready to request an appointment?</span>
        <h2>Start a conversation and the team will follow up.</h2>
        <p>Submitting a request does not confirm an appointment; availability is discussed with you directly.</p>
        <ConversationButton ariaLabel="Start a conversation about an appointment" />
      </section>
    </>
  );
}
