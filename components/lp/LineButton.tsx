"use client";

import { MessageCircle, ChevronRight } from "lucide-react";

const DEFAULT_LINE_URL = "https://lin.ee/bbJLZFe";
const envLineUrl = process.env.NEXT_PUBLIC_LP_LINE_URL;
// 広告から来た方を予約アプリで自動記録するときは、LIFF（https://liff.line.me/<紹介と同じLIFF>/ad?c=<広告の区別>）を入れる（11/28 方式A）。
export const LP_LINE_URL = envLineUrl && /^https:\/\/(lin\.ee|line\.me|liff\.line\.me)\//.test(envLineUrl) ? envLineUrl : DEFAULT_LINE_URL;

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
    <ChevronRight className="lp-line-chevron" size={20} aria-hidden="true" />
  </a>;
}

export function StickyLineButton() {
  return <div className="lp-sticky"><p>通常3,080円 → <strong>1,500円</strong>（税込）</p><LineButton position="sticky" /></div>;
}
