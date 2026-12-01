import type { Metadata } from "next";
import { WORK } from "@/site/work/content";
import { OurWork } from "@/site/work/our-work";

export const metadata: Metadata = {
  title: `${WORK.title} | Keystone`,
  description: WORK.lead,
  robots: { index: false, follow: false },
};

export default function OurWorkPage() {
  return <OurWork />;
}
