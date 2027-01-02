import type { Metadata } from "next";
import { Legal } from "@/components/legal";
export const metadata: Metadata = { title: "Terms of Use", robots: { index: false }, alternates: { canonical: "/terms" } };
export default function Page() { return <Legal title="Terms of Use" />; }
