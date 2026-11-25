import Image, { type StaticImageData } from "next/image";
import { sections as s } from "./content";
import { LineButton, StickyLineButton } from "./LineButton";
import { Reveal } from "./Reveal";
import logo from "@/public/images/anandah-logo.webp";
import hero from "@/public/images/lp/shoot_counsel_smile.jpg";
import portrait from "@/public/images/lp/shoot_portrait_white.jpg";
import beforeAfter from "@/public/images/lp/before-after.jpg";
import corridor from "@/public/images/lp/shoot_portrait_corridor.jpg";
import tatami from "@/public/images/lp/shoot_tatami_wide.jpg";
import sofa from "@/public/images/lp/shoot_sofa_talk.jpg";
import consult from "@/public/images/lp/shoot_tatami_consult.jpg";
import ear from "@/public/images/lp/solution.jpg";
import earClose from "@/public/images/lp/shoot_ear_close.jpg";
import caseOne from "@/public/images/lp/case-01-card-v6.jpg";
import caseTwo from "@/public/images/lp/case-02-card-v6.jpg";
import sky from "@/public/images/lp/shoot_temple_sky.jpg";
import corridorTwo from "@/public/images/lp/shoot_portrait_corridor2.jpg";
import room from "@/public/images/lp/shoot_tatami_ear.jpg";
import smile from "@/public/images/lp/shoot_counsel_smile2.jpg";
import temple from "@/public/images/lp/sairinji-front.webp";

const clean = (text: string) => text.replaceAll("**", "");
function Text({ text }: { text: string }) {
  return <>{text.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part)}</>;
}
function P({ text, className = "" }: { text: string; className?: string }) {
  return <p className={`lp-text ${text.startsWith("※") ? "lp-note" : ""} ${className}`}><Text text={text} /></p>;
}
function Heading({ text }: { text: string }) { return <h2 className="lp-heading">{clean(text)}</h2>; }
function Photo({ src, className = "" }: { src: StaticImageData; className?: string }) {
  return <Image src={src} alt="" className={`lp-photo ${className}`} sizes="(max-width: 540px) 100vw, 540px" />;
}
function Icon({ kind }: { kind: number }) {
  const paths = [
    <path key="talk" d="M7 9h25v18H20l-8 6v-6H7V9Zm8 7h10m-10 5h7M35 17h6v19h-6v5l-8-5h-7v-5" />,
    <path key="scale" d="M10 8h28a3 3 0 0 1 3 3v28H7V11a3 3 0 0 1 3-3Zm4 8q10-9 20 0l-5 8H19l-5-8Zm10-3v7" />,
    <path key="plan" d="M17 9H9v33h30V9h-8M18 5h12v8H18V5Zm-3 17 3 3 5-6m4 4h6M15 33h18" />,
    <path key="ear" d="M14 17c0-17 25-17 25 0 0 10-10 12-11 21-1 8-12 7-13 0m7-21c0-8 10-8 10 0 0 5-8 6-8 13" />,
    <path key="noexercise" d="M8 19v10m5-14v18m22-18v18m5-14v10M13 24h22M9 40 39 8" />,
    <path key="pair" d="M17 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm14 0a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM7 38c0-8 4-12 10-12 3 0 5 1 7 3 2-2 4-3 7-3 6 0 10 4 10 12" />,
    <path key="calendar" d="M9 12h30v28H9V12Zm0 8h30M17 7v9m14-9v9M18 30l4 4 8-8" />,
  ];
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}
function Price({ text }: { text: string }) {
  return <div className="lp-price">{text.split("\n").map((line, i) => line.includes("3,080") ? <p key={i} className="lp-price-number"><span className="lp-regular">通常<s>{line.split(" → ")[0].replace("通常", "")}</s> → </span><strong>1,500<span>円</span></strong><small>（税込）</small></p> : <p key={i}>{line}</p>)}</div>;
}
function Hero() {
  return <section className="lp-hero">
    <div className="lp-hero-visual"><Image src={hero} alt="" priority sizes="(max-width: 540px) 100vw, 540px" /><p className="lp-area">{s[0][0]}</p></div>
    <div className="lp-hero-copy"><h1>何度もダイエットに<br />失敗してきた私が、<br /><span>運動なしで<span className="lp-hero-result">4か月<strong>−10<span>kg。</span></strong></span></span></h1><P text={s[0][2]} /></div>
    <P text={s[0][3]} className="lp-hero-question" />
    <div className="lp-hero-offer">
      <div className="lp-badges">{["運動なし", "オーナーが\n毎回1対1", "女性専用\n完全予約制"].map((label, i) => <div key={label}><Icon kind={i + 4} /><span>{label}</span></div>)}</div>
      <div className="lp-offer-card"><LineButton position="section-1" id="lp-first-line" /><Price text={s[0][4].split("\n").slice(1).join("\n")} /></div>
      <P text={s[0][5]} />
    </div>
  </section>;
}
function Concerns() {
  return <section className="lp-section lp-concerns"><Heading text={s[1][0]} /><ul>{s[1][1].split("□").filter(Boolean).map((item, i) => <li key={i}><span className="lp-check">□</span><span>{item.trim()}</span></li>)}</ul><div className="lp-arrows" aria-hidden="true" /><P text={s[1][2]} className="lp-concern-end" /></section>;
}
function Profile() {
  return <section className="lp-section lp-profile"><div className="lp-profile-top"><Photo src={portrait} /><span className="lp-label">PROFILE</span></div><Heading text={s[2][0]} />
    <div className="lp-prose">{s[2].slice(1,7).map((text, i) => <P text={text} key={i} />)}</div>
    <div className="lp-transformation"><P text={s[2][7].split("\n")[0]} /><div className="lp-gold-medallion"><Text text={s[2][7].split("\n")[1]} /></div><Photo src={beforeAfter} /><div className="lp-ba-labels"><span>BEFORE</span><span>AFTER</span></div></div>
    <P text={s[2][8]} /><Photo src={corridor} className="lp-story-portrait" />
    <div className="lp-prose">{s[2].slice(9,15).map((text, i) => <P text={text} key={i} />)}</div><LineButton position="section-3" />
  </section>;
}
function Differences() {
  const points = [{ text: s[3][1], photo: tatami }, { text: s[3][3], photo: sofa }, { text: s[3][4], photo: consult }];
  return <section className="lp-section lp-differences"><Heading text={s[3][0]} />{points.map(({text, photo}, i) => <article className="lp-point" key={i}><span className="lp-point-tag">POINT <b>0{i+1}</b></span><h3>{clean(text.split("\n")[0])}</h3><Photo src={photo} /><P text={text.split("\n").slice(1).join("\n")} />{i === 0 && <P text={s[3][2]} className="lp-aside" />}</article>)}<aside className="lp-ear"><Heading text={s[3][5].split("\n")[0]} /><div className="lp-ear-photos"><Photo src={ear} /><Photo src={earClose} /></div><P text={s[3][5].split("\n").slice(1).join("\n")} /></aside></section>;
}
function Records() {
  return <section className="lp-section lp-records"><Heading text={s[4][0]} />{[caseOne,caseTwo].map((photo,i) => { const lines=s[4][i+1].split("\n"); return <article className="lp-case" key={i}><span className="lp-label">CASE</span><Photo src={photo} /><P text={lines[0]} /><p className="lp-case-result"><span>3か月で</span><strong>{clean(lines[1]).replace("3か月で","")}</strong></p><blockquote>{lines.slice(2).join("\n")}</blockquote></article>; })}<div className="lp-mini-cases">{s[4][3].split("\n").map(line => <article key={line}><p>{line.split("　")[0]}</p><p>{line.split("　")[1].split("で")[0]}で</p><strong>{line.split("で")[1]}</strong></article>)}</div><P text={s[4][4]} /><LineButton position="section-5" /></section>;
}
function TempleStory() {
  return <section className="lp-temple"><Photo src={sky} /><div className="lp-section"><Heading text={s[5][0]} /><div className="lp-prose">{s[5].slice(1,6).map((text,i) => <P text={text} key={i} />)}<Photo src={corridorTwo} className="lp-story-portrait" />{s[5].slice(6,8).map((text,i) => <P text={text} key={i} />)}<Photo src={room} /><P text={s[5][8]} /></div></div></section>;
}
function Experience() {
  const steps=s[6][2].split("\n").slice(1).join("\n").split(/(?=[①②③④])/).filter(Boolean);
  return <section className="lp-experience"><div className="lp-section lp-experience-top"><Heading text={s[6][0]} /><div className="lp-offer-card"><Price text={s[6][1]} /></div></div><div className="lp-section"><Heading text={s[6][2].split("\n")[0]} /><ol className="lp-steps">{steps.map((text,i) => <li key={i}><div className="lp-step-icon"><span>STEP <b>0{i+1}</b></span><Icon kind={i} /></div><P text={text.trim()} /></li>)}</ol><LineButton position="section-7" /><div className="lp-reservation"><h3>{clean(s[6][4].split("\n")[0])}</h3><ol>{s[6][4].split("\n").slice(1).join("\n").split(/(?=[①②③])/).filter(Boolean).map((text,i) => <li key={i}><P text={text.trim()} /></li>)}</ol></div></div></section>;
}
function Questions() {
  return <section className="lp-section lp-faq"><span className="lp-label">FAQ</span><Heading text={s[7][0]} />{s[7].slice(1).map((text,i) => {const lines=text.split("\n"); const end=lines.findIndex(line => !line.startsWith("**")); return <details key={i} open={i === 0}><summary>{clean(lines.slice(0,end).join("\n"))}<span className="lp-toggle" aria-hidden="true" /></summary><div className="lp-answer"><P text={lines.slice(end).join("\n")} /></div></details>;})}</section>;
}
function Closing() {
  return <section className="lp-closing"><Photo src={smile} /><div className="lp-section"><Heading text={s[8][0]} /><P text={s[8][1]} className="lp-closing-quote" /><P text={s[8][2]} /><P text={s[8][3]} /><div className="lp-offer-card"><Price text={s[8][4]} /><LineButton position="section-9" /></div></div></section>;
}
function Access() {
  const lines=s[9][0].split("\n");
  return <section className="lp-section lp-access"><span className="lp-label">ACCESS</span><Heading text="アクセス" /><Photo src={temple} /><div className="lp-address"><p>{lines.slice(0,2).join("\n")}</p><p>{lines.slice(2,4).join("\n")}</p><p>{lines[4]}</p><p>{lines.slice(5).join("\n")}</p></div><iframe title="最林寺内 Anandahの所在地" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.6330405352337!2d138.26049419999998!3d34.89056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601a4f85adbfa935%3A0x7d525ec99e5c359!2z44Ki44OK44Oz44OA77yIQW5hbmRhaO-8ieiIsOOBpOOBvOODgOOCpOOCqOODg-ODiOOCteODreODsw!5e0!3m2!1sja!2sjp!4v1735061614740!5m2!1sja!2sjp" width="100%" height="320" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="lp-map-link" href="https://www.google.com/maps/search/?api=1&query=静岡県藤枝市下藪田322最林寺" target="_blank" rel="noopener noreferrer">Googleマップで見る</a></section>;
}
export function LandingPage() {
  return <main className="lp-shell"><header className="lp-header"><Image src={logo} alt="" sizes="36px" /><span><small>{s[9][0].split("\n")[0]}</small>Anandah</span></header><Hero /><Concerns /><Profile /><Differences /><Records /><TempleStory /><Experience /><Questions /><Closing /><Access /><footer className="lp-footer"><p>{s[10][0].split("\n")[0]}</p><p><a href="/lp/tokushoho">特定商取引法に基づく表記</a>｜<a href="/lp/privacy">プライバシーポリシー</a></p></footer><StickyLineButton /><Reveal /></main>;
}
