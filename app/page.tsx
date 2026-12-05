import { Hero } from "@/components/sections/Hero";
import { Schedule } from "@/components/sections/Schedule";
import { WorkTeaser } from "@/components/sections/WorkTeaser";
import { Contact } from "@/components/sections/Contact";
import { getSchedule } from "@/lib/get-schedule";

// Rebuild at most every 10 minutes, so schedule changes on Twitch show up without a deploy.
export const revalidate = 600;

export default async function Home() {
    const schedule = await getSchedule();
    return (
        <>
            <Hero schedule={schedule} />
            <Schedule schedule={schedule} />
            <WorkTeaser />
            <Contact />
        </>
    );
}
