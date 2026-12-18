/** The languages RANA speaks, with the English name shown in the hero. */
export const languageNames = {
  en: "English",
  te: "Telugu",
  hi: "Hindi",
  ta: "Tamil",
  kn: "Kannada",
  ml: "Malayalam",
  mr: "Marathi",
  bn: "Bengali",
  gu: "Gujarati",
  pa: "Punjabi",
  or: "Odia",
} as const;

export type LanguageCode = keyof typeof languageNames;

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && Object.hasOwn(languageNames, value);
}

/**
 * Main language of each Indian state, by ISO 3166-2 code. Old and new codes are
 * both listed. States whose main language RANA doesn't speak are left out.
 */
const languageByRegion: Record<string, LanguageCode> = {
  AP: "te",
  TG: "te",
  TS: "te",
  TN: "ta",
  PY: "ta",
  KA: "kn",
  KL: "ml",
  LD: "ml",
  MH: "mr",
  WB: "bn",
  TR: "bn",
  GJ: "gu",
  DH: "gu",
  DN: "gu",
  DD: "gu",
  PB: "pa",
  OD: "or",
  OR: "or",
  BR: "hi",
  CG: "hi",
  CT: "hi",
  CH: "hi",
  DL: "hi",
  HP: "hi",
  HR: "hi",
  JH: "hi",
  MP: "hi",
  RJ: "hi",
  UK: "hi",
  UT: "hi",
  UP: "hi",
};

export function languageForLocation(
  country: string | null,
  region: string | null,
): LanguageCode {
  if (country !== "IN" || !region) return "en";
  return languageByRegion[region] ?? "en";
}
