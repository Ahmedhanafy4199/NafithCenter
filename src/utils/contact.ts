import { siteConfig } from "@/data/site";

/**
 * Builds a WhatsApp click-to-chat URL ONLY when a confirmed number is configured.
 * Returns null when whatsappNumber is still pending, preventing broken or fake links.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  const number = siteConfig.contact.whatsappNumber;
  if (!number) return null;

  const digits = number.replace(/[^\d]/g, "");
  if (!digits) return null;

  const base = `https://wa.me/${digits}`;
  if (!message) return base;

  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a safe mailto link to the center's confirmed email address.
 * Uses encodeURIComponent (%20) instead of URLSearchParams (+) so spaces render
 * properly across Gmail, Outlook, Apple Mail, and mobile mail apps.
 */
export function buildMailtoUrl(subject?: string, body?: string): string {
  const email = siteConfig.contact.email;
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return parts.length > 0 ? `mailto:${email}?${parts.join("&")}` : `mailto:${email}`;
}

/**
 * Builds a direct Gmail web compose URL so desktop browser users without
 * a configured default mailto handler can still send emails in one click.
 */
export function buildGmailComposeUrl(subject?: string, body?: string): string {
  const email = siteConfig.contact.email;
  const parts: string[] = [
    "view=cm",
    "fs=1",
    `to=${encodeURIComponent(email)}`,
  ];
  if (subject) parts.push(`su=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `https://mail.google.com/mail/?${parts.join("&")}`;
}

export function formatPhoneHref(phone: string | null): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

export function formatArabicDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
