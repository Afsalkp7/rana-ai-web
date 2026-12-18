"use client";

import { useEffect, useState } from "react";
import { isLanguageCode, type LanguageCode } from "@/content/visitor-language";

/** Don't hold the hero back for longer than this, in ms. */
const TIMEOUT = 1500;

/**
 * The language of the visitor's region, or null until it is known. Falls back
 * to English. Add `?lang=te` to the page address to preview another language.
 */
export function useVisitorLanguage() {
  const [language, setLanguage] = useState<LanguageCode | null>(null);

  useEffect(() => {
    let isCurrent = true;
    detectLanguage().then((detected) => {
      if (isCurrent) setLanguage(detected);
    });
    return () => {
      isCurrent = false;
    };
  }, []);

  return language;
}

async function detectLanguage(): Promise<LanguageCode> {
  const preview = new URLSearchParams(window.location.search).get("lang");
  if (isLanguageCode(preview)) return preview;

  try {
    const response = await fetch("/api/visitor-language", {
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const { language } = await response.json();
    return isLanguageCode(language) ? language : "en";
  } catch {
    return "en";
  }
}
