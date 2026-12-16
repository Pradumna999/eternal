/**
 * Environment-backed site configuration.
 *
 * Automatically resolves Vercel production/preview URLs when
 * NEXT_PUBLIC_SITE_URL is not explicitly set, while keeping safe local
 * fallbacks for development.
 */
const resolvedOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
  "http://localhost:3000";

export const siteUrl = resolvedOrigin.replace(/\/+$/, "");

export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "eternal.labs.official@gmail.com";

export const communityUrl = process.env.NEXT_PUBLIC_COMMUNITY_URL?.trim() ?? "";

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl + "/").toString();
}
