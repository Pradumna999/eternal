/**
 * Environment-backed site configuration.
 *
 * The real domain, contact address and community link are open questions, so
 * they come from the environment. Every consumer handles an empty value with a
 * designed empty state rather than a fake address.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "eternal.labs.official@gmail.com";

export const communityUrl = process.env.NEXT_PUBLIC_COMMUNITY_URL?.trim() ?? "";

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl + "/").toString();
}
