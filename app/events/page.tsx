import type { Metadata } from "next";
import { EventsContent } from "@/components/sections/EventsContent";

export const metadata: Metadata = {
    title: "Events — itsspekkie",
    description: "Community tournaments and other events from itsSpekkie.",
};

export default function EventsPage() {
    return <EventsContent />;
}
