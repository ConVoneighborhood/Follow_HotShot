/** Shared settings for the 18+ subscriber area (/watch). Safe to import from proxy, server and client. */
export const ADULT_COOKIE = "fh_18";
// No max age: the 18+ answer lasts until the browser is closed, so the question is asked on every new visit.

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
