import type { Metadata } from "next";
import { privacyText } from "@/components/lp/legal-content";
export const metadata: Metadata = { title: "プライバシーポリシー", robots: { index: false, follow: false } };
export default function Page() {
  return <main className="lp-shell lp-legal">
    <h1>プライバシーポリシー</h1>
    {privacyText.split("\n\n").map((block, index) => <div key={index}>{block.split("\n").map((line, i) => line.startsWith("### ") ? <h2 key={i}>{line.slice(4)}</h2> : line.startsWith("- ") ? <p className="lp-legal-item" key={i}>{line.slice(2)}</p> : <p key={i}>{line}</p>)}</div>)}
    <a className="lp-back" href="/lp/">広告用LPに戻る</a>
  </main>;
}
