/**
 * Draft content is visible while developing and excluded from production
 * builds. This file must stay free of server imports because project rows are
 * rendered inside a client component.
 */
export const isDraftVisible = process.env.NODE_ENV !== "production";
