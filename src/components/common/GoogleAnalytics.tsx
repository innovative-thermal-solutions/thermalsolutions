"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const STORAGE_KEY = "its_cookie_consent_v2";

export function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
          setConsented(false);
          return;
        }
        const parsed = JSON.parse(raw);
        setConsented(parsed?.choice === "all");
      } catch {
        setConsented(false);
      }
    };

    checkConsent();
    window.addEventListener("its-cookie-consent-updated", checkConsent);
    return () => window.removeEventListener("its-cookie-consent-updated", checkConsent);
  }, []);

  if (!measurementId || !consented) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
