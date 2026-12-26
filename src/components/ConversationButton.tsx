"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useConversation,
  type OpenConversationOptions
} from "@/components/ConversationDialogProvider";

type ConversationButtonProps = OpenConversationOptions & {
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
  onBeforeOpen?: () => void;
};

export function ConversationButton({
  mode = "appointment",
  service,
  interest,
  organisation,
  className = "button button-premium",
  children,
  ariaLabel,
  onBeforeOpen
}: ConversationButtonProps) {
  const { openForm } = useConversation();
  const t = useTranslations("Common");

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      onClick={() => {
        onBeforeOpen?.();
        openForm({ mode, service, interest, organisation });
      }}
    >
      {children ?? (
        <>
          {t("startConversation")} <MessageCircle size={17} aria-hidden="true" />
        </>
      )}
    </button>
  );
}
