import type { Metadata } from "next";
import { SchedulePageContent } from "@/components/sections/SchedulePageContent";
import { getSchedule } from "@/lib/get-schedule";
import { getClan } from "@/lib/get-clan";

export const metadata: Metadata = {
  title: "Schedule — itsspekkie",
  description: "When Spekkie is live on Twitch: weekly schedule and upcoming streams, in Dutch time.",
};

// Rebuild at most every 10 minutes, so schedule changes on Twitch (and the clan war) show up without a deploy.
export const revalidate = 600;

export default async function SchedulePage() {
  const [schedule, clan] = await Promise.all([getSchedule(), getClan()]);
  return <SchedulePageContent schedule={schedule} clan={clan} />;
}
