import { google } from "googleapis";
import { toUpload, type Upload } from "@/lib/schedule";
import { describeKey, googlePrivateKey } from "@/lib/google-key";

const DAY_MS = 86_400_000;
const SETTINGS = ["GOOGLE_UPLOADS_CALENDAR_ID", "GOOGLE_SERVICE_ACCOUNT_EMAIL", "GOOGLE_PRIVATE_KEY"] as const;

// Planned YouTube uploads, read from a Google Calendar: add an event (with a start time) for each
// upload, repeating ones included, and it shows on the schedule. Titles starting "Upload long-form:"
// or "Post Short:" set the kind, and an event at 00:00 shows as the day only; see toUpload for what
// of the title visitors see. Uses the same service account as the sign-up sheet; share the calendar
// with that account's email ("See all event details") and set GOOGLE_UPLOADS_CALENDAR_ID to the
// calendar's ID (Calendar settings > Integrate calendar).
// Returns [] when not set up or when Google can't be reached, so the schedule never breaks on it; the
// reason goes to the server log (Vercel: the build log, then the runtime logs on each rebuild).
export async function getUploads(now = new Date()): Promise<Upload[]> {
    const missing = SETTINGS.filter((name) => !process.env[name]);
    if (missing.length > 0) {
        console.warn(`Uploads calendar skipped, not set: ${missing.join(", ")}`);
        return [];
    }
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: googlePrivateKey(),
            },
            scopes: ["https://www.googleapis.com/auth/calendar.readonly"],
        });
        const { data } = await google.calendar({ version: "v3", auth }).events.list({
            calendarId: process.env.GOOGLE_UPLOADS_CALENDAR_ID!.trim(),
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
    } catch (error) {
        // A 404 here usually means the calendar isn't shared with this service account; a DECODER
        // error that GOOGLE_PRIVATE_KEY isn't a key, so its shape (never its content) is logged too.
        const message = error instanceof Error ? error.message : String(error);
        const key = /DECODER|PEM|private key/i.test(message) ? ` (GOOGLE_PRIVATE_KEY: ${describeKey()})` : "";
        console.error(`Uploads calendar unreadable as ${clientEmail}: ${message}${key}`);
        return [];
    }
}
