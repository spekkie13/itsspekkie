// The stream schedule, built on the server from Twitch (or the config fallback) and formatted by
// the components. All times are Amsterdam time, where the stream runs from.
// No imports, so `node --experimental-strip-types lib/schedule.test.mjs` can load it directly.

export const TIME_ZONE = "Europe/Amsterdam";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_MS = 86_400_000;
// How far ahead the upcoming list looks.
const UPCOMING_DAYS = 14;

export type WeekSlot = { day: string; time: string | null };
export type Stream = { start: string; end: string | null; title: string; category: string | null; canceled: boolean };
// A YouTube upload planned in the uploads calendar (see lib/uploads.ts and toUpload below). `title`
// is empty when it isn't for visitors yet; `dayOnly` when it's planned for a day rather than a time.
export type UploadKind = "video" | "short";
export type Upload = { start: string; kind: UploadKind; title: string; dayOnly: boolean };
// An upload in a week cell: its time, or null when it's planned for the day.
export type UploadSlot = { kind: UploadKind; time: string | null };
export type StreamSchedule = {
    week: WeekSlot[]; // Mon..Sun, the recurring stream time per day
    upcoming: Stream[]; // the next two weeks, by start time
    vacation: { start: string; end: string } | null;
    zone: string; // "CET" or "CEST" when the schedule was built
    calendarUrl: string | null; // Twitch's iCalendar feed; null when the schedule comes from the config
    uploads: Upload[]; // planned uploads in the next two weeks, by start time
    uploadWeek: UploadSlot[][]; // Mon..Sun, the uploads in the seven days from today
};

const noUploads = () => ({ uploads: [] as Upload[], uploadWeek: DAYS.map(() => [] as UploadSlot[]) });

// The `data` of Twitch's GET /helix/schedule, the fields used here.
export type TwitchSchedule = {
    broadcaster_id: string;
    segments:
        | {
              start_time: string;
              end_time: string | null;
              title: string;
              canceled_until: string | null;
              is_recurring: boolean;
              category: { name: string } | null;
          }[]
        | null;
    vacation: { start_time: string; end_time: string } | null;
};

const partsFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
});

// Weekday (0 = Mon), calendar date, clock time and zone name of an instant, in Amsterdam.
export function amsterdam(at: Date) {
    const parts = partsFormat.formatToParts(at);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)!.value;
    return {
        weekday: DAYS.indexOf(get("weekday")),
        date: `${get("year")}-${get("month")}-${get("day")}`,
        time: `${get("hour")}:${get("minute")}`,
        zone: get("timeZoneName"),
    };
}

// The instant at which it is `time` on `date` in Amsterdam.
function fromAmsterdam(date: string, time: string) {
    const asUtc = Date.parse(`${date}T${time}:00Z`);
    const wall = amsterdam(new Date(asUtc));
    const offset = Date.parse(`${wall.date}T${wall.time}:00Z`) - asUtc;
    return new Date(asUtc - offset);
}

// A stream is over once it ends, or once it starts when it has no end time.
export const isOver = (stream: Stream, now: Date) => new Date(stream.end ?? stream.start) <= now;

// The fallback: the weekly pattern from lib/config.ts, turned into dated streams.
export function fromConfig(week: readonly WeekSlot[], now = new Date()): StreamSchedule {
    const today = amsterdam(now);
    const upcoming: Stream[] = [];
    for (let ahead = 0; ahead < UPCOMING_DAYS; ahead++) {
        const time = week[(today.weekday + ahead) % 7]?.time;
        if (!time) continue;
        const date = new Date(Date.parse(today.date) + ahead * DAY_MS).toISOString().slice(0, 10);
        const start = fromAmsterdam(date, time);
        if (start > now) upcoming.push({ start: start.toISOString(), end: null, title: "", category: null, canceled: false });
    }
    return { week: week.map(({ day, time }) => ({ day, time })), upcoming, vacation: null, zone: today.zone, calendarUrl: null, ...noUploads() };
}

// The uploads calendar is a working planner, with titles like "Upload long-form: <title>" and
// "Post Short: <file name>", set at 00:00 when only the day is decided. Only what's meant for visitors
// comes out: the prefix sets the kind and is dropped, a video keeps its title unless it's still TBD,
// a Short only says it's a Short (its name is a file name), and 00:00 means the day without a time.
// A title without either prefix counts as a video.
const SHORT_PREFIX = /^\s*(?:post\s+)?short\s*:\s*/i;
const VIDEO_PREFIX = /^\s*(?:upload\s+)?(?:long-?form|video)\s*:\s*/i;
export function toUpload(summary: string, start: string): Upload {
    const short = SHORT_PREFIX.test(summary);
    const title = short ? "" : summary.replace(VIDEO_PREFIX, "").trim();
    return {
        start,
        kind: short ? "short" : "video",
        title: /\bTBD\b/i.test(title) ? "" : title,
        dayOnly: amsterdam(new Date(start)).time === "00:00",
    };
}

// An upload is over once it's out; one planned for a day, once that day is over.
export const isUploadOver = (upload: Upload, now: Date) =>
    upload.dayOnly ? amsterdam(new Date(upload.start)).date < amsterdam(now).date : new Date(upload.start) <= now;

// Adds the planned uploads: the week shows the ones in the seven days from today (including any
// earlier today), the list only those still to come in the next two weeks. Uploads carry on during
// a stream break.
export function withUploads(schedule: StreamSchedule, uploads: readonly Upload[], now = new Date()): StreamSchedule {
    const today = amsterdam(now);
    const horizon = now.getTime() + UPCOMING_DAYS * DAY_MS;
    const sorted = [...uploads].sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
    const uploadWeek: UploadSlot[][] = DAYS.map(() => []);
    for (const upload of sorted) {
        const at = amsterdam(new Date(upload.start));
        const daysAhead = Math.round((Date.parse(at.date) - Date.parse(today.date)) / DAY_MS);
        if (daysAhead >= 0 && daysAhead < 7) uploadWeek[at.weekday].push({ kind: upload.kind, time: upload.dayOnly ? null : at.time });
    }
    const listed = (u: Upload) => !isUploadOver(u, now) && Date.parse(u.start) < horizon;
    return { ...schedule, uploads: sorted.filter(listed), uploadWeek };
}

// The schedule as set on Twitch. The week shows recurring streams only; the upcoming list also has
// one-off streams, marks cancelled ones and leaves out anything during vacation mode, since Twitch
// keeps those segments in the response.
export function fromTwitch(data: TwitchSchedule, now = new Date()): StreamSchedule {
    const vacation =
        data.vacation && new Date(data.vacation.end_time) > now
            ? { start: data.vacation.start_time, end: data.vacation.end_time }
            : null;
    const onBreak = (start: Date) => vacation !== null && start >= new Date(vacation.start) && start < new Date(vacation.end);
    const horizon = new Date(now.getTime() + UPCOMING_DAYS * DAY_MS);

    const week: WeekSlot[] = DAYS.map((day) => ({ day, time: null }));
    const upcoming: Stream[] = [];
    const segments = [...(data.segments ?? [])].sort((a, b) => Date.parse(a.start_time) - Date.parse(b.start_time));
    for (const segment of segments) {
        const start = new Date(segment.start_time);
        if (segment.is_recurring) {
            const { weekday, time } = amsterdam(start);
            week[weekday].time ??= time;
        }
        const stream: Stream = {
            start: segment.start_time,
            end: segment.end_time,
            title: segment.title,
            category: segment.category?.name ?? null,
            canceled: segment.canceled_until !== null,
        };
        if (start < horizon && !onBreak(start) && !isOver(stream, now)) upcoming.push(stream);
    }

    return {
        week,
        upcoming,
        vacation,
        zone: amsterdam(now).zone,
        calendarUrl: `https://api.twitch.tv/helix/schedule/icalendar?broadcaster_id=${data.broadcaster_id}`,
        ...noUploads(),
    };
}

// The next stream that hasn't started and isn't cancelled: weekday (0 = Mon), calendar days from
// today and start time, all in Amsterdam time.
export function nextStream(upcoming: readonly Stream[], now = new Date()) {
    const next = upcoming.find((s) => !s.canceled && new Date(s.start) > now);
    if (!next) return null;
    const at = amsterdam(new Date(next.start));
    const daysAhead = Math.round((Date.parse(at.date) - Date.parse(amsterdam(now).date)) / DAY_MS);
    return { index: at.weekday, daysAhead, time: at.time, start: next.start };
}

// A date in Amsterdam time, in the visitor's chosen site language.
export function formatDate(iso: string, locale: string, options: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-US", { timeZone: TIME_ZONE, ...options }).format(new Date(iso));
}
