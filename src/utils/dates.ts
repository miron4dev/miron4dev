export const CAREER_START_YEAR = 2013;
export const CAREER_START_MONTH = 4; // May (0-indexed)

export function getYearsOfExperience(now: Date = new Date()): number {
  return (
    now.getFullYear() -
    CAREER_START_YEAR -
    (now.getMonth() < CAREER_START_MONTH ? 1 : 0)
  );
}

export function getCurrentYear(now: Date = new Date()): number {
  return now.getFullYear();
}
