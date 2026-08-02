/**
 * MVP interface is Hebrew-only, so this is a plain string dictionary rather
 * than a full i18n library — pulling in i18next now would be dependency
 * weight with no second locale to justify it yet. When Stage 2 adds an
 * English interface (plan section 4), this is the seam to swap for a real
 * i18n library without touching call sites.
 */
import type { ContextTag } from "@/types/content";

export const contextTagLabels: Record<ContextTag, string> = {
  formal: "רשמי",
  casual: "יומיומי",
  friendly: "חברי",
  family: "משפחתי",
};
