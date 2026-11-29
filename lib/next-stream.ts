type Slot = { day: string; time: string | null };

// Index (0 = Mon) of the next scheduled stream and how many days away it is, in Amsterdam time
// (the schedule is CET). Today counts until its start time has passed.
export function nextStream(schedule: Slot[], now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  const today = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  const clock = `${get("hour")}:${get("minute")}`;

  for (let ahead = 0; ahead < 8; ahead++) {
    const i = (today + ahead) % 7;
    const time = schedule[i]?.time;
    if (time && (ahead > 0 || clock < time)) return { index: i, daysAhead: ahead, time };
  }
  return null;
}
