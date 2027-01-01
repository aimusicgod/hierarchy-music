import type { Metadata } from "next";
import { DeviceSettings } from "@/components/library";
export const metadata: Metadata = { title: "Settings", robots: { index: false } };
export default function Page() {
  return <div className="wrap page narrow"><h1>Settings</h1><p>Fan accounts are not open yet. These settings apply to this device only.</p><DeviceSettings /></div>;
}
