const activityIds = new Set(["lesson-0", "lesson-1", "quiz", "pairs", "order", "symbols"]);
const xpPerActivity = 10;
const xpPerLevel = 50;

export function localDay(date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function utcDate(day) {
  return new Date(`${day}T00:00:00Z`);
}

function isCalendarDay(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = utcDate(day);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

export function parseProgress(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    for (const [day, ids] of Object.entries(parsed)) {
      if (!isCalendarDay(day) || !Array.isArray(ids) || !ids.length ||
        !ids.every((id) => activityIds.has(id)) || new Set(ids).size !== ids.length) return {};
    }
    return parsed;
  } catch {
    return {};
  }
}

export function awardActivity(history, id, day) {
  if (!activityIds.has(id)) return history;
  const completed = history[day] ?? [];
  if (completed.includes(id)) return history;
  return { ...history, [day]: [...completed, id] };
}

export function summarizeProgress(history, today) {
  const xp = Object.values(history).reduce((total, ids) => total + ids.length * xpPerActivity, 0);
  const todayCount = history[today]?.length ?? 0;
  let streak = 0;
  if (today) {
    // The keys already represent local dates. Use UTC only to step through the calendar
    // without treating a 23- or 25-hour day as a gap.
    const cursor = utcDate(today);
    if (!todayCount) cursor.setUTCDate(cursor.getUTCDate() - 1);
    while (history[cursor.toISOString().slice(0, 10)]) {
      streak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
  }
  return { xp, level: 1 + Math.floor(xp / xpPerLevel), streak, todayCount };
}
