import type { Metadata } from "next";
import { CodeContent } from "@/components/sections/CodeContent";

export const metadata: Metadata = {
  title: "Code — itsspekkie",
  description: "Projects by Spekkie: stream tooling, web apps and APIs.",
};

export default function CodePage() {
  return <CodeContent />;
}
