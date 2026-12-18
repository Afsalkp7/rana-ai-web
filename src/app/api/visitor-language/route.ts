import { headers } from "next/headers";
import { languageForLocation } from "@/content/visitor-language";

/**
 * Picks the sample-call language from the approximate location that Vercel
 * adds to each request. Only the language is returned; nothing is stored.
 * Without those headers, as in local development, the answer is English.
 */
export async function GET() {
  const requestHeaders = await headers();
  const language = languageForLocation(
    requestHeaders.get("x-vercel-ip-country"),
    requestHeaders.get("x-vercel-ip-country-region"),
  );

  return Response.json(
    { language },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
