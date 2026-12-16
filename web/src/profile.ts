// Shared facts for the homepage and the resume page.

/** First professional role: LogicUs Solutions, July 2019. */
const CAREER_START = { year: 2019, month: 7 }

/** Whole years of professional experience as of today (e.g. 7 in Dec 2026). */
export function yearsOfExperience(now: Date = new Date()): number {
  const months = (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month)
  return Math.max(0, Math.floor(months / 12))
}

/** "7+ years", always current. */
export const EXPERIENCE = yearsOfExperience() + "+ years"
