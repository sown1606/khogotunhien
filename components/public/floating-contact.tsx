"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { type Locale, t } from "@/lib/i18n";
import { normalizePhoneLink } from "@/lib/utils";

type FloatingContactProps = {
  phoneNumber?: string | null;
  zaloLink?: string | null;
  primaryLabel?: string | null;
  secondaryLabel?: string | null;
  locale?: Locale;
};

export function FloatingContact({
  phoneNumber,
  zaloLink,
  primaryLabel,
  secondaryLabel,
  locale = "vi",
}: FloatingContactProps) {
  if (!zaloLink && !phoneNumber) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
      className="fixed bottom-4 right-3 z-40 rounded-full border border-stone-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-sm sm:rounded-2xl sm:p-2 sm:bottom-5 sm:right-5"
    >
      <div className="grid gap-1.5 sm:min-w-[168px] sm:gap-2">
        {zaloLink ? (
          <Button asChild className="size-11 justify-center rounded-full px-0 text-xs sm:h-10 sm:w-auto sm:justify-start sm:px-3 sm:text-sm">
            <Link href={zaloLink} target="_blank" rel="noreferrer" aria-label={primaryLabel || t(locale, "Nhắn Zalo", "Contact via Zalo")}>
              <MessageCircle className="size-5 sm:size-4" />
              <span className="hidden sm:inline">{primaryLabel || t(locale, "Nhắn Zalo", "Contact via Zalo")}</span>
            </Link>
          </Button>
        ) : (
          <div />
        )}
        {phoneNumber ? (
          <Button asChild variant="secondary" className="size-11 justify-center rounded-full px-0 text-xs sm:h-10 sm:w-auto sm:justify-start sm:px-3 sm:text-sm">
            <a href={normalizePhoneLink(phoneNumber)} aria-label={secondaryLabel || t(locale, "Gọi ngay", "Call now")}>
              <Phone className="size-5 sm:size-4" />
              <span className="hidden sm:inline">{secondaryLabel || t(locale, "Gọi ngay", "Call now")}</span>
            </a>
          </Button>
        ) : (
          <div />
        )}
      </div>
    </motion.div>
  );
}
