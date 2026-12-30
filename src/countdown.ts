const startYear = 2026
export const totalYears = 7
const start = Date.UTC(startYear, 11, 26)
const endYear = startYear + totalYears
const end = Date.UTC(endYear, 11, 26)

export function getCountdown(now: Date) {
  // Compare local calendar dates on a uniform scale, even on 23- or 25-hour days.
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  if (today <= start) return { years: totalYears, months: 0, days: 0, completed: 0 }
  if (today >= end) return { years: 0, months: 0, days: 0, completed: totalYears }

  const year = now.getFullYear()
  // Count back in whole months from the deadline. The remaining days run
  // from today to the next 26th, even in February or a 31-day month.
  const nextMonth = now.getMonth() + (now.getDate() > 26 ? 1 : 0)
  const nextMilestone = Date.UTC(year, nextMonth, 26)
  const months = (endYear - year) * 12 + 11 - nextMonth

  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: (nextMilestone - today) / 86_400_000,
    completed: year - startYear - (today < Date.UTC(year, 11, 26) ? 1 : 0),
  }
}
