import type { Metadata } from "next";
import { SchedulePageContent } from "@/components/sections/SchedulePageContent";

export const metadata: Metadata = {
  title: "Schedule — itsspekkie",
  description: "When Spekkie is live on Twitch: weekly schedule and upcoming streams, all times CET.",
};

export default function SchedulePage() {
  return <SchedulePageContent />;
}