import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { siteConfig } from "@/lib/config";
import { validateSignup } from "@/lib/signup";
import { googlePrivateKey } from "@/lib/google-key";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets"];
const RANGE = "Blad1!A:G";

async function getSheetClient() {
    const auth = new google.auth.GoogleAuth({
        credentials: {
            client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            private_key: googlePrivateKey(),
        },
        scopes: SCOPES,
    });
    return google.sheets({ version: "v4", auth });
}

const isKnownEvent = (id: unknown) => id === siteConfig.signups.eventId;

// POST — submit a signup
export async function POST(req: NextRequest) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    if (typeof body !== "object" || body === null) {
        return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    if (!isKnownEvent(body.eventId)) {
        return NextResponse.json({ error: "Unknown event" }, { status: 400 });
    }
    if (!siteConfig.signups.open) {
        return NextResponse.json({ error: "Signups are closed" }, { status: 403 });
    }

    const signup = validateSignup(body);
    if ("invalid" in signup) {
        return NextResponse.json({ error: `Invalid field: ${signup.invalid}` }, { status: 400 });
    }

    try {
        const sheets = await getSheetClient();
        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: RANGE,
            // RAW stores input as plain text, so a value like "=HYPERLINK(...)" never becomes a formula.
            valueInputOption: "RAW",
            requestBody: {
                values: [[
                    siteConfig.signups.eventId,
                    signup.twitch,
                    signup.ign,
                    signup.tag,
                    signup.th,
                    signup.discord,
                    new Date().toISOString(),
                ]],
            },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Signup error:", error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}

// GET — public signup count for an event. Entries stay private in the sheet.
export async function GET(req: NextRequest) {
    const eventId = req.nextUrl.searchParams.get("eventId");
    if (!isKnownEvent(eventId)) {
        return NextResponse.json({ error: "Unknown event" }, { status: 400 });
    }

    try {
        const sheets = await getSheetClient();
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: RANGE,
        });
        const total = (response.data.values || []).filter((row) => row[0] === eventId).length;
        return NextResponse.json({ eventId, total });
    } catch (error) {
        console.error("Signup read error:", error);
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}
