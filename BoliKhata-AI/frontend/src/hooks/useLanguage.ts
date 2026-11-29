"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_LANGUAGE } from "@/lib/languages";
import { LanguageCode } from "@/types";

const STORAGE_KEY = "bolikhata_language";
const LANGUAGE_EVENT = "bolikhata-language-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}

function getSnapshot(): LanguageCode {
  const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
  return saved ?? DEFAULT_LANGUAGE;
}

function getServerSnapshot(): LanguageCode {
  return DEFAULT_LANGUAGE;
}

export function useLanguage() {
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLanguage = useCallback((lang: LanguageCode) => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  }, []);

  return { language, setLanguage };
}
