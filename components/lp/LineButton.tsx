"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ChevronRight } from "lucide-react";
import type { AnandhaLpWindow } from "./threads-source";

const DEFAULT_LINE_URL = "https://lin.ee/bbJLZFe";
const envLineUrl = process.env.NEXT_PUBLIC_LP_LINE_URL;
// 広告から来た方を予約アプリで自動記録するときは、LIFF（https://liff.line.me/<紹介と同じLIFF>/ad?c=<広告の区別>）を入れる（11/28 方式A）。
export const LP_LINE_URL = envLineUrl && /^https:\/\/(lin\.ee|line\.me|liff\.line\.me)\//.test(envLineUrl) ? envLineUrl : DEFAULT_LINE_URL;

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function LineButton({ position, id }: { position: string; id?: string }) {
  const [href, setHref] = useState(LP_LINE_URL);
  useEffect(() => {
    // どこから来たか（Threads・広告ごとの入口）の判定と目印の差し替えは、layout の読み込み中のスクリプト（threads-source.ts）が置いたものを使う。
    const lp = (window as AnandhaLpWindow).__anandhaLp;
    if (lp) setHref(lp.lineUrl(LP_LINE_URL));
  }, []);
  function track() {
    const tracking = window as TrackingWindow;
    try { tracking.fbq?.("track", "Lead"); } catch { /* Navigation remains available. */ }
    try { tracking.gtag?.("event", "lp_line_click", { position }); } catch { /* Navigation remains available. */ }
  }
  return <a id={id} className="lp-line" href={href} onClick={track}>
    <MessageCircle size={23} aria-hidden="true" />
    <span>LINEで体験の日時を選ぶ</span>
    <ChevronRight className="lp-line-chevron" size={20} aria-hidden="true" />
  </a>;
}

export function StickyLineButton() {
  return <div className="lp-sticky"><p>通常3,080円 → <strong>1,500円</strong>（税込）</p><LineButton position="sticky" /></div>;
}
