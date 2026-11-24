"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ChevronRight } from "lucide-react";

const DEFAULT_LINE_URL = "https://lin.ee/bbJLZFe";
const envLineUrl = process.env.NEXT_PUBLIC_LP_LINE_URL;
export const LP_LINE_URL = envLineUrl && /^https:\/\/(lin\.ee|line\.me)\//.test(envLineUrl) ? envLineUrl : DEFAULT_LINE_URL;

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function LineButton({ position, id }: { position: string; id?: string }) {
  function track() {
    const tracking = window as TrackingWindow;
    try { tracking.fbq?.("track", "Lead"); } catch { /* Navigation remains available. */ }
    try { tracking.gtag?.("event", "lp_line_click", { position }); } catch { /* Navigation remains available. */ }
  }
  return <a id={id} className="lp-line" href={LP_LINE_URL} onClick={track}>
    <MessageCircle size={23} aria-hidden="true" />
    <span>LINEで体験の日時を選ぶ</span>
    <ChevronRight size={20} aria-hidden="true" />
  </a>;
}

export function StickyLineButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const first = document.getElementById("lp-first-line");
    if (!first) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(first);
    return () => observer.disconnect();
  }, []);
  return visible ? <div className="lp-sticky"><LineButton position="sticky" /></div> : null;
}
