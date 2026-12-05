import { google } from "googleapis";
import { toUpload, type Upload } from "@/lib/schedule";

const DAY_MS = 86_400_000;

// Planned YouTube uploads, read from a Google Calendar: add an event (with a start time) for each
// upload, repeating ones included, and it shows on the schedule. Titles starting "Upload long-form:"
// or "Post Short:" set the kind, and an event at 00:00 shows as the day only; see toUpload for what
// of the title visitors see. Uses the same service account as the
// sign-up sheet; share the calendar with that account's email ("See all event details") and set
// GOOGLE_UPLOADS_CALENDAR_ID to the calendar's ID (Calendar settings > Integrate calendar).
// Returns [] when not set up or when Google can't be reached, so the schedule never breaks on it.
export async function getUploads(now = new Date()): Promise<Upload[]> {
    const calendarId = process.env.GOOGLE_UPLOADS_CALENDAR_ID;
    if (!calendarId || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) return [];
    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
            },
            scopes: ["https://www.googleapis.com/auth/calendar.readonly"],
        });
        const { data } = await google.calendar({ version: "v3", auth }).events.list({
            calendarId,
            // From a day back, so the week still shows an upload that went out earlier today.
            timeMin: new Date(now.getTime() - DAY_MS).toISOString(),
            timeMax: new Date(now.getTime() + 15 * DAY_MS).toISOString(),
            singleEvents: true, // expands repeating events into their dates
            orderBy: "startTime",
            maxResults: 50,
        });
        return (data.items ?? [])
            .filter((event) => event.status !== "cancelled" && event.start?.dateTime)
            .map((event) => toUpload(event.summary ?? "", new Date(event.start!.dateTime!).toISOString()));
    } catch {
        return [];
    }
}
