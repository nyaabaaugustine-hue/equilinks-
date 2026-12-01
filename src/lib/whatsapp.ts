import { site } from "@/content/site";

/**
 * One wa.me link for every surface that offers WhatsApp, so changing
 * `WHATSAPP_PHONE` moves the floating pill and the mobile action bar together.
 */
export function whatsappHref(): string {
  const configured = process.env.WHATSAPP_PHONE?.trim() || site.whatsapp;
  const digits = configured.replace(/\D/g, "");
  const number = digits.startsWith("00") ? digits.slice(2) : digits;
  const message = encodeURIComponent(`Hello ${site.name}, I'd like to start a conversation.`);

  return `https://wa.me/${number}?text=${message}`;
}
