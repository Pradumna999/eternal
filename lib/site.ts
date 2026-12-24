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

/**
 * Discord invite. The env var can override it per deployment; the public
 * invite is the fallback so a build without the env file still points to the
 * real community space.
 */
const DISCORD_INVITE_URL = "https://discord.gg/FcD2QCYC8B";

export const communityUrl =
  process.env.NEXT_PUBLIC_COMMUNITY_URL?.trim() || DISCORD_INVITE_URL;

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl + "/").toString();
}
