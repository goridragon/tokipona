import assert from "node:assert/strict";
import { test } from "node:test";
import { awardActivity, localDay, parseProgress, summarizeProgress } from "./progress.mjs";

const day = "2026-04-30";
const nextDay = "2026-05-01";

test("awards 10 XP only once per known activity per local date", () => {
  const empty = Object.freeze({});
  assert.deepEqual(summarizeProgress(empty, day), { xp: 0, level: 1, streak: 0, todayCount: 0 });

  const ids = ["lesson-0", "lesson-1", "quiz", "pairs", "order", "symbols"];
  let history = empty;
  for (const [i, id] of ids.entries()) {
    history = awardActivity(history, id, day);
    assert.deepEqual(summarizeProgress(history, day), {
      xp: (i + 1) * 10, level: i < 4 ? 1 : 2, streak: 1, todayCount: i + 1,
    });
  }

  const before = JSON.stringify(history);
  for (const rejected of [...ids, "lesson-2", "__proto__", null]) {
    assert.equal(awardActivity(history, rejected, day), history);
  }
  assert.equal(JSON.stringify(history), before);
  assert.deepEqual(summarizeProgress(history, day), { xp: 60, level: 2, streak: 1, todayCount: 6 });

  const tomorrow = awardActivity(history, "quiz", nextDay);
  assert.deepEqual(summarizeProgress(tomorrow, nextDay), { xp: 70, level: 2, streak: 2, todayCount: 1 });
  assert.equal(JSON.stringify(history), before);
  assert.deepEqual(empty, {});
});

test("midnight resets today's count and a missed day expires the streak, not XP", () => {
  const earlier = awardActivity({}, "quiz", "2026-04-29");
  const history = awardActivity(earlier, "quiz", day);
  assert.deepEqual(summarizeProgress(history, nextDay), { xp: 20, level: 1, streak: 2, todayCount: 0 });
  assert.deepEqual(summarizeProgress(history, "2026-05-02"), { xp: 20, level: 1, streak: 0, todayCount: 0 });
  assert.deepEqual(summarizeProgress(awardActivity(history, "quiz", "2026-05-02"), "2026-05-02"), {
    xp: 30, level: 1, streak: 1, todayCount: 1,
  });
});

test("uses local dates and counts adjacent dates across a daylight-saving change", () => {
  const originalTZ = process.env.TZ;
  process.env.TZ = "America/New_York";
  try {
    const before = new Date("2026-03-09T03:59:59.999Z");
    const after = new Date("2026-03-09T04:00:00.000Z");
    assert.equal(localDay(before), "2026-03-08");
    assert.equal(localDay(after), "2026-03-09");

    let history = awardActivity({}, "quiz", localDay(new Date("2026-03-08T04:59:59.999Z")));
    history = awardActivity(history, "quiz", localDay(before));
    assert.deepEqual(summarizeProgress(history, localDay(after)), { xp: 20, level: 1, streak: 2, todayCount: 0 });
  } finally {
    if (originalTZ === undefined) delete process.env.TZ;
    else process.env.TZ = originalTZ;
  }
});

test("reload restores valid activity history and rejects malformed or inconsistent data", () => {
  const history = awardActivity(awardActivity({}, "quiz", "2024-02-29"), "pairs", "2024-03-01");
  const restored = parseProgress(JSON.stringify(history));
  assert.deepEqual(summarizeProgress(restored, "2024-03-01"), { xp: 20, level: 1, streak: 2, todayCount: 1 });
  assert.equal(awardActivity(restored, "pairs", "2024-03-01"), restored);

  for (const invalid of [
    null, "{", "null", "[]", "42",
    '{"2026-4-30":["quiz"]}', '{"2026-02-29":["quiz"]}', '{"2026-04-31":["quiz"]}',
    '{"2026-04-30":[]}', '{"2026-04-30":"quiz"}', '{"2026-04-30":["quiz","quiz"]}',
    '{"2026-04-30":["quiz","typo"]}', '{"__proto__":["quiz"]}',
    '{"2026-04-30":["quiz"],"xp":1000}',
  ]) {
    assert.deepEqual(summarizeProgress(parseProgress(invalid), day), { xp: 0, level: 1, streak: 0, todayCount: 0 });
  }
});
