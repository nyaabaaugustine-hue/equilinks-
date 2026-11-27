"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { ContactForm } from "@/components/ContactForm";

export type ConversationMode = "appointment" | "enquiry";

export type OpenConversationOptions = {
  mode?: ConversationMode;
  service?: string;
  interest?: string;
  organisation?: boolean;
};

type ConversationState = {
  mode: ConversationMode;
  service?: string;
  interest?: string;
  organisation?: boolean;
};

type ConversationContextValue = {
  openForm: (options?: OpenConversationOptions) => void;
  closeForm: () => void;
};

const ConversationContext = createContext<ConversationContextValue | null>(null);

export function useConversation() {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error("useConversation must be used inside ConversationDialogProvider");
  }
  return context;
}

export function ConversationDialogProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [state, setState] = useState<ConversationState | null>(null);

  const closeForm = useCallback(() => {
    setState(null);
  }, []);

  const openForm = useCallback((options: OpenConversationOptions = {}) => {
    if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    setState({
      mode: options.mode ?? "appointment",
      service: options.service,
      interest: options.interest,
      organisation: options.organisation
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (state && !dialog.open) {
      dialog.showModal();
    } else if (!state && dialog.open) {
      dialog.close();
    }
  }, [state]);

  useEffect(() => {
    if (!state) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [state]);

  useEffect(() => {
    if (!state) return;
    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    const firstField = dialog.querySelector<HTMLElement>("input:not([tabindex='-1']), select, textarea");
    (firstField ?? dialog.querySelector<HTMLElement>("button"))?.focus();
  }, [state]);

  useEffect(() => {
    closeForm();
  }, [pathname, closeForm]);

  function handleClose() {
    const trigger = triggerRef.current;
    setState(null);
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }

  const value = useMemo(() => ({ openForm, closeForm }), [openForm, closeForm]);
  const isEnquiry = state?.mode === "enquiry";
  const title = isEnquiry ? "Start a conversation" : "Request an appointment";
  const description = isEnquiry
    ? "Tell us what you would like to ask. The team will reply during opening hours."
    : "Share the details needed to arrange a conversation. Submission does not confirm an appointment.";

  return (
    <ConversationContext.Provider value={value}>
      {children}

      <dialog
        ref={dialogRef}
        className="conversation-dialog"
        aria-labelledby="conversation-dialog-title"
        aria-describedby="conversation-dialog-description"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeForm();
        }}
      >
        {state && (
          <div className="dialog-shell">
            <button type="button" className="dialog-close" onClick={closeForm} aria-label="Close form">
              <X size={20} aria-hidden="true" />
            </button>

            <div className="dialog-header">
              <span className="eyebrow">{isEnquiry ? "General enquiry" : "Appointments"}</span>
              <h2 id="conversation-dialog-title">{title}</h2>
              <p id="conversation-dialog-description">{description}</p>
            </div>

            {isEnquiry ? (
              <ContactForm
                key="enquiry"
                defaultInterest={state.interest}
                showOrganisationFields={state.organisation}
                onAppointmentRequest={() =>
                  setState((current) =>
                    current ? { ...current, mode: "appointment", service: undefined } : current
                  )
                }
              />
            ) : (
              <BookingForm key="appointment" defaultService={state.service} />
            )}
          </div>
        )}
      </dialog>
    </ConversationContext.Provider>
  );
}
