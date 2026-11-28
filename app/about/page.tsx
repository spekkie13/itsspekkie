import type { Metadata } from "next";
import { AboutContent } from "@/components/sections/AboutContent";

export const metadata: Metadata = {
  title: "About — itsspekkie",
  description: "Spekkie: Dutch streamer, developer and musician.",
};

export default function AboutPage() {
  return <AboutContent />;
}