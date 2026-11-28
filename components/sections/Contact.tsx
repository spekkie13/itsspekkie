"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

export function Contact() {
  const { t } = useLocale();

  return (
    <section className="py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow mb-2">{t.contact.eyebrow}</p>
          <h2 className="h-section mb-4">{t.contact.title}</h2>
          <p className="max-w-lg text-white/60 leading-relaxed">{t.contact.body}</p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <a href={`mailto:${siteConfig.email}`} className="btn-primary">
            {t.contact.cta}
          </a>
          {/* Shown as text too, so people without a mail client can copy it. */}
          <p className="text-sm text-white/40 select-all">{siteConfig.email}</p>
        </div>
      </div>
    </section>
  );
}
