import type { Metadata } from "next";
import { lpMetadata } from "@/components/lp/content";
import { LandingPage } from "@/components/lp/LandingPage";

export const metadata: Metadata = { ...lpMetadata, robots: { index: false, follow: false } };
export default function Page() { return <LandingPage />; }
