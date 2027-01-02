import type { Metadata } from "next";
import { Legal } from "@/components/legal";
export const metadata: Metadata = { title: "Privacy Policy", robots: { index: false }, alternates: { canonical: "/privacy" } };
export default function Page() { return <Legal title="Privacy Policy" />; }
