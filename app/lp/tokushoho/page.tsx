import type { Metadata } from "next";
import { legalRows } from "@/components/lp/legal-content";
export const metadata: Metadata = { title: "特定商取引法に基づく表記", robots: { index: false, follow: false } };
export default function Page() {
  return <main className="lp-shell lp-legal">
    <h1>特定商取引法に基づく表記</h1>
    <table><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody>{legalRows.map(([label, text]) => <tr key={label}><th scope="row">{label}</th><td>{text}</td></tr>)}</tbody></table>
    <a className="lp-back" href="/lp/">広告用LPに戻る</a>
  </main>;
}
