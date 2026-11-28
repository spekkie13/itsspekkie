import type { Metadata } from "next";
import { MusicContent } from "@/components/sections/MusicContent";

export const metadata: Metadata = {
  title: "Music — itsspekkie",
  description: "Music by Spekkie.",
};

export default function MusicPage() {
  return <MusicContent />;
}
