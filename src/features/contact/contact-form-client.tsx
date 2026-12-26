"use client";

import * as React from "react";
import { Mail, ShieldAlert, CheckCircle2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { buildGmailComposeUrl, buildMailtoUrl, buildWhatsAppUrl } from "@/utils/contact";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

type MessageType = "استفسار عام" | "مقترح" | "شكوى";

/**
 * Privacy-first message composer for inquiries, suggestions, and complaints.
 * Does NOT submit to any backend or collect medical/sensitive health data.
 * Composes a direct Email (mailto) or WhatsApp message (when official number is configured).
 */
export function ContactFormClient() {
  const [name, setName] = React.useState("");
  const [messageType, setMessageType] = React.useState<MessageType>("استفسار عام");
  const [message, setMessage] = React.useState("");
  const [preparedNotice, setPreparedNotice] = React.useState<string | null>(null);

  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);

  const composeText = () => {
    const cleanName = name.trim() || "غير مذكور";
    const cleanMessage = message.trim() || "—";
    return `نوع الرسالة: ${messageType}\nالاسم: ${cleanName}\n\nالرسالة:\n${cleanMessage}`;
  };

  const handleEmailSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = `${messageType} - ${siteConfig.name}`;
    const mailtoUrl = buildMailtoUrl(subject, composeText());
    window.location.href = mailtoUrl;
    setPreparedNotice("تم تجهيز رسالتك لفتحها عبر تطبيق البريد الإلكتروني.");
  };

  const handleGmailSend = () => {
    if (!message.trim()) return;
    const subject = `${messageType} - ${siteConfig.name}`;
    const gmailUrl = buildGmailComposeUrl(subject, composeText());
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setPreparedNotice("تم فتح صفحة كتابة الرسالة في Gmail مع تفاصيل رسالتك جاهزة للإرسال.");
  };

  const handleWhatsAppSend = () => {
    if (!message.trim()) return;
    const url = buildWhatsAppUrl(composeText());
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    setPreparedNotice("تم فتح محادثة واتساب مع نص رسالتك الجاهز للإرسال.");
  };

  return (
    <form onSubmit={handleEmailSend} className="space-y-5">
      {/* Privacy reminder */}
      <div className="flex items-start gap-2.5 rounded-xl border border-brand-crimson-muted bg-brand-crimson-soft/60 px-4 py-3 text-xs leading-6 text-brand-charcoal">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" aria-hidden="true" />
        <p>
          <strong>ملاحظة للخصوصية:</strong> هذا النموذج مخصص للاستفسارات العامة
          والشكاوى والمقترحات فقط. يُرجى <strong>عدم كتابة أي بيانات طبية أو معلومات صحية حساسة</strong>.
        </p>
      </div>

      {/* Type selector */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-brand-charcoal-dark">
          نوع الرسالة
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(["استفسار عام", "مقترح", "شكوى"] as MessageType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMessageType(type)}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all sm:text-sm",
                messageType === type
                  ? "border-brand-crimson bg-brand-crimson text-white shadow-sm"
                  : "border-surface-border bg-white text-brand-charcoal-soft hover:border-brand-crimson/40 hover:text-brand-crimson"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Name (optional) */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-2 block text-sm font-semibold text-brand-charcoal-dark"
        >
          الاسم <span className="text-brand-crimson">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="أدخل اسمك الكريم"
          className="h-11 w-full rounded-xl border border-surface-border bg-white px-4 text-sm text-brand-charcoal-dark placeholder:text-brand-charcoal-muted/70 focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
        />
      </div>

      {/* Message body */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-semibold text-brand-charcoal-dark"
        >
          تفاصيل الرسالة <span className="text-brand-crimson">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب استفسارك العام أو مقترحك أو ملاحظتك الإدارية هنا (دون معلومات طبية)..."
          className="w-full resize-y rounded-xl border border-surface-border bg-white p-4 text-sm leading-7 text-brand-charcoal-dark placeholder:text-brand-charcoal-muted/70 focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
        />
      </div>

      {preparedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{preparedNotice}</span>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          {hasWhatsApp ? (
            <Button
              type="button"
              variant="whatsapp"
              size="lg"
              onClick={handleWhatsAppSend}
              disabled={!message.trim()}
              className="btn-sheen flex-1"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>إرسال عبر واتساب</span>
            </Button>
          ) : (
            <span
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "flex-1 cursor-not-allowed opacity-65"
              )}
              title="سيتم التفعيل فور إضافة رقم واتساب الرسمي"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>واتساب (قيد التفعيل)</span>
            </span>
          )}

          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleGmailSend}
            disabled={!message.trim()}
            className="btn-sheen flex-1"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>إرسال عبر Gmail</span>
          </Button>
        </div>

        {/* <Button
          type="submit"
          variant="outline"
          size="md"
          disabled={!message.trim()}
          className="w-full"
        >
          <Mail className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
          <span>فتح عبر تطبيق البريد الافتراضي ({siteConfig.contact.email})</span>
        </Button> */}
      </div>

      {/* <p className="text-xs leading-6 text-brand-charcoal-muted">
        لا يُحفظ هذا النموذج في أي قاعدة بيانات؛ بل يفتح مباشرة تطبيق البريد الإلكتروني
        أو واتساب على جهازك لإرسال الرسالة إلى{" "}
        <span dir="ltr" className="font-medium text-brand-charcoal">
          {siteConfig.contact.email}
        </span>
        .
      </p> */}
    </form>
  );
}
