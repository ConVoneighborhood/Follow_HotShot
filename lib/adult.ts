/** Shared settings for the 18+ subscriber area (/watch). Safe to import from proxy, server and client. */
export const ADULT_COOKIE = "fh_18";
export const ADULT_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // ask again every 30 days

/**
 * Master switch for the adult library. Keep it OFF until compliance is done:
 * third-party age verification, 2257 records + custodian, attorney sign-off, processor approval.
 * Set ADULT_SECTION_ENABLED=true in Vercel env vars to open it. Staff can always preview.
 */
export function adultSectionOpen() {
  return process.env.ADULT_SECTION_ENABLED === "true";
}

/** Restricted To Adults label: lets parental-control filters block the section. */
export const RTA_LABEL = "RTA-5042-1996-1400-1577-RTA";
