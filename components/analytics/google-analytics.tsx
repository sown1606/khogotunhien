"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest("a");
      if (!link || !window.gtag) return;
      const href = link.getAttribute("href") || "";
      const isYouTube = href.includes("youtube.com/") || href.includes("youtu.be/");
      if (isYouTube || link.dataset.gaEvent === "click_share_card") {
        const videoMatch = href.match(/(?:shorts\/|watch\?v=|youtu\.be\/)([\w-]{6,})/);
        window.gtag("event", isYouTube ? "click_share_video" : "click_share_card", {
          link_url: href,
          link_text: link.dataset.gaTitle || link.textContent?.trim().split("\n")[0]?.trim() || "",
          section_title: link.dataset.gaSection || "",
          video_id: videoMatch?.[1] || "",
          page_path: window.location.pathname,
          transport_type: "beacon",
        });
      } else if (href.includes("zalo.me")) {
        window.gtag("event", "click_zalo", { link_url: href, page_path: window.location.pathname });
      } else if (href.startsWith("tel:")) {
        window.gtag("event", "click_call", { link_url: href, page_path: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
