import { Hero } from "@/components/sections/Hero";
import { Schedule } from "@/components/sections/Schedule";
import { WorkTeaser } from "@/components/sections/WorkTeaser";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
    return (
        <>
            <Hero />
            <Schedule />
            <WorkTeaser />
            <Contact />
        </>
    );
}
