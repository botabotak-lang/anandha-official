import Image, { type StaticImageData } from "next/image";
import { sections as s, templeChapterTitle } from "./content";
import { adEntries, adEntryCss, type AdEntryContent } from "./ad-entries";
import { LineButton, StickyLineButton } from "./LineButton";
import logo from "@/public/images/anandah-logo.webp";
import hero from "@/public/images/lp/shoot_counsel_smile.jpg";
import portrait from "@/public/images/lp/shoot_portrait_white2.jpg";
import ownerBefore from "@/public/images/lp/owner_before.jpg";
import ownerAfter from "@/public/images/lp/owner_after.jpg";
import corridor from "@/public/images/lp/shoot_portrait_corridor.jpg";
import sofa from "@/public/images/lp/shoot_sofa_talk.jpg";
import ear from "@/public/images/lp/solution.jpg";
import earSide from "@/public/images/lp/shoot_ear_side.jpg";
import caseOneBefore from "@/public/images/lp/case1_before.jpg";
import caseOneAfter from "@/public/images/lp/case1_after.jpg";
import caseTwoBefore from "@/public/images/lp/case2_before.jpg";
import caseTwoAfter from "@/public/images/lp/case2_after.jpg";
import sky from "@/public/images/lp/shoot_temple_sky.jpg";
import room from "@/public/images/lp/shoot_shoji_wide.jpg";
import temple from "@/public/images/lp/sairinji-front.webp";
import diffExercise from "@/public/images/lp/diff_exercise.webp";
import diffDining from "@/public/images/lp/diff_dining.webp";
import { beforeAfterCases } from "@/lib/beforeAfterCases";
import { Motion } from "./Motion";

const menu = [["profile", "オーナーについて"], ["difference", "今までのダイエットとの違い"], ["records", "通われた方の記録"], ["temple", "お寺の中のサロン"], ["experience", "体験の内容と料金"], ["faq", "よくある質問"], ["access", "アクセス"]];
const clean = (text: string) => text.replaceAll("**", "");
const storyHighlights = [
  "私の体重は増え続けました。", "本来の自分になれた。",
  "何かの形でお寺に貢献したい。", "私は最高に幸せです。",
];
function Text({ text }: { text: string }) {
  const marked = storyHighlights.reduce((value, phrase) => value.replaceAll(phrase, `**${phrase}**`), text);
  return <>{marked.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith("**") ? <strong className="lp-marker" data-anim="marker" key={i}>{part.slice(2, -2)}</strong> : part)}</>;
}
// Only the three requested headings use smaller particles; line breaks stay intact.
function Typeset({ text, particles = false }: { text: string; particles?: boolean }) {
  const value = clean(text);
  const particlePositions = new Set<number>();
  if (particles) {
    // Match particles in these headings, without shrinking the で in です.
    for (const match of value.matchAll(/(ダイエット)([にを])|(私)(が)|(なし)(で)|(オーナー|私自身|以前)(の)|(頑張る)(のは)|(やめ)(に)/g)) {
      const groups = match.slice(1).filter((part): part is string => part !== undefined);
      const start = match.index! + groups[0].length;
      for (let i = 0; i < groups[1].length; i++) particlePositions.add(start + i);
    }
  }
  return <>{value.split("").map((char, i, chars) => {
    const className = "「」".includes(char) ? `lp-bracket ${char === "「" && (i === 0 || chars[i - 1] === "\n") ? "lp-bracket-start" : ""}` : particlePositions.has(i) ? "lp-particle" : undefined;
    return className ? <span className={className} key={i}>{char}</span> : char;
  })}</>;
}
function P({ text, className = "" }: { text: string; className?: string }) {
  return <p className={`lp-text ${text.startsWith("※") ? "lp-note" : ""} ${className}`}><Text text={text} /></p>;
}
function Heading({ text, particles = false }: { text: string; particles?: boolean }) {
  return <h2 className="lp-heading"><Typeset text={text} particles={particles} /></h2>;
}
function Photo({ src, className = "", alt = "" }: { src: StaticImageData; className?: string; alt?: string }) {
  return <Image src={src} alt={alt} className={`lp-photo ${className}`} sizes="(max-width: 540px) 100vw, 540px" />;
}
function Comparison({ before, after, who }: { before: StaticImageData; after: StaticImageData; who: string }) {
  return <div className="lp-comparison" data-anim="compare">{[before, after].map((src, i) => <figure key={i}><Photo src={src} alt={`${who}の${i === 0 ? "始める前" : "始めた後"}の写真`} /><figcaption>{i === 0 ? "BEFORE" : "AFTER"}</figcaption></figure>)}</div>;
}
function Price({ text }: { text: string }) {
  return <div className="lp-price">{text.split("\n").map((line, i) => line.includes("3,080") ? <p key={i} className="lp-price-number"><span className="lp-regular"><span className="lp-regular-label">通常</span><s>3,080円</s><span className="lp-price-arrow"> → </span></span><strong>1,500<span>円</span></strong><small>（税込）</small></p> : <p className={i === 0 ? "lp-price-title" : "lp-price-duration"} key={i}>{line}</p>)}</div>;
}
function Result({ text, still = false }: { text: string; still?: boolean }) {
  const [period, amount] = clean(text).split("で");
  return <p className="lp-case-result" data-anim={still ? undefined : "count"}><span className="lp-result-period">{period}で</span><strong className="lp-result-number"><span>−</span><b data-count={still ? undefined : true}>{amount.replace("−", "").replace("kg", "")}</b><span>kg</span></strong></p>;
}
// 1画面目の写真は、出す側の1枚だけを先に読み込む（隠れている側の写真を読み込まない）
const heroPreload = `(function(){var a=window.__anandhaLp,l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';l.href=a&&a.threads?${JSON.stringify(hero.src)}:a&&a.photo||${JSON.stringify(adEntries[0].photo.src)};document.head.appendChild(l);})();`;
// 「何度もダイエットに…4か月−10kg。」の見出しの組み方。count は数字の数え上げ（Threadsの入口だけ）
function RecordTitle({ count = false }: { count?: boolean }) {
  return <h1><Typeset text={clean(s[0][1]).split("\n").slice(0, 2).join("\n")} particles /><br /><span className="lp-hero-last"><Typeset text="運動なしで" particles /><span className="lp-hero-months">4か月</span><span className="lp-hero-minus">−</span><strong className="lp-hero-number"><b data-count={count ? true : undefined}>10</b></strong><span className="lp-hero-unit">kg</span><span className="lp-hero-stop">。</span></span></h1>;
}
function AdEntry({ entry }: { entry: AdEntryContent }) {
  const place = <p className="lp-ad-place"><span>{entry.place[0]}</span><strong className="lp-marker">{entry.place[1]}</strong></p>;
  const isRecord = entry.title === "record";
  return <div className="lp-ad" data-entry={entry.mark ?? "default"}>
    <div className="lp-ad-visual"><Image src={entry.photo} alt={entry.photoAlt} loading="lazy" sizes="(max-width: 540px) 100vw, 540px" /></div>
    <div className={isRecord ? "lp-ad-copy lp-ad-copy-record" : "lp-ad-copy"}>
      {entry.placeFirst && place}
      {isRecord ? <RecordTitle /> : <h1><Typeset text={entry.title} /></h1>}
      {!entry.placeFirst && place}
      {entry.lead && <p className="lp-ad-lead">{entry.lead.split("\n").map(line => <span key={line}>{line}</span>)}</p>}
      <div className="lp-ad-record">{entry.result && <Result text={entry.result} still />}<p>{entry.person}</p></div>
      <p className="lp-text lp-note">{s[0][2].split(/(?<=、)/).map(part => <span key={part}>{part}</span>)}</p>
    </div>
    {entry.temple && <div className="lp-ad-temple">
      <h2><Typeset text={entry.temple.title} /></h2>
      {entry.temple.text.map(text => <p className="lp-text" key={text}>{text}</p>)}
    </div>}
    <p className="lp-ad-area">{s[0][0]}</p>
  </div>;
}
function Hero() {
  return <section className="lp-hero" data-anim="hero">
    {adEntries.map(entry => <AdEntry entry={entry} key={entry.name} />)}
    <div className="lp-th">
    <div className="lp-hero-visual"><Image src={hero} alt="オーナーの窪田佑美が、お客様のお話をうかがっている様子" loading="lazy" sizes="(max-width: 540px) 92vw, 497px" /></div>
    <div className="lp-hero-copy">
      <p className="lp-area">{s[0][0].split("\n").map(line => <span key={line}>{line}</span>)}</p>
      <RecordTitle count />
      <P text={s[0][2]} />
    </div>
    </div>
    <P text={s[0][3]} className="lp-hero-question" />
    <div className="lp-hero-offer">
      <div className="lp-badges">{["運動なし", "オーナーが\n毎回1対1", "女性専用\n完全予約制"].map(label => <div key={label}><span>{label}</span></div>)}</div>
      <div className="lp-offer-card"><Price text={s[0][4].split("\n").slice(1).join("\n")} /></div>
      <LineButton position="section-1" id="lp-first-line" />
      <P text={s[0][5]} />
    </div>
  </section>;
}
function Concerns() {
  return <section className="lp-section lp-concerns"><Heading text={s[1][0]} /><ul data-anim="list">{s[1][1].split("□").filter(Boolean).map((item, i) => <li key={i} style={{ transitionDelay: `${i * 90}ms` }}><span className="lp-check" aria-hidden="true" /><span>{item.trim().replace(/\n　/g, "\n")}</span></li>)}</ul><div className="lp-arrow" aria-hidden="true" /><p className="lp-text lp-concern-end"><Typeset text={s[1][2]} particles /></p></section>;
}
// 広告（お寺）から来た方に「耳つぼダイエットのこと」と分かるよう、出会いの一文の「耳つぼダイエット」だけを大きくする。Threadsから来た方には lp.css で元の見た目に戻す（12/31 窪田さん）
const earpointLead = "そこで出会ったのが、\n";
function EarpointP({ text }: { text: string }) {
  const [before, after] = text.split(earpointLead);
  const word = "耳つぼダイエット";
  return <p className="lp-text">{before}{earpointLead}<strong className="lp-marker lp-earpoint" data-anim="marker">{word}</strong>{after.slice(word.length)}</p>;
}
function Profile() {
  return <section className="lp-section lp-profile" id="profile">
    <div className="lp-profile-top"><Photo src={portrait} alt="オーナーの窪田佑美" /><Heading text={s[2][0].replace("オーナーの", "オーナーの\n")} /></div>
    <div className="lp-prose">{s[2].slice(1, 7).map((text, i) => i === 1 ? <p className="lp-text lp-story-intro" key={i}>{text.split(/(3年|50万円)/).map((part, j) => /^(3年|50万円)$/.test(part) ? <strong className="lp-story-number" key={j}>{part}</strong> : part)}</p> : text.includes(earpointLead) ? <EarpointP text={text} key={i} /> : <P text={text} key={i} />)}</div>
    <div className="lp-transformation"><P text={s[2][7].split("\n")[0]} /><div className="lp-gold-medallion" data-anim="pop"><span>{clean(s[2][7].split("\n")[1]).split(/(4|60|50|で、|から)/).map((part, i) => /^(4|60|50)$/.test(part) ? <strong key={i}>{part}</strong> : /^(で、|から)$/.test(part) ? <span key={i}>{part}<br /></span> : part)}</span></div><Comparison before={ownerBefore} after={ownerAfter} who="オーナー" /></div>
    <P text={s[2][8]} /><div className="lp-story-row"><P text={s[2][9]} className="lp-story-side" /><div data-anim="wipe"><Photo src={corridor} className="lp-story-portrait" alt="最林寺の廊下に立つオーナー" /></div></div>
    <div className="lp-prose">{s[2].slice(10, 15).map((text, i) => <P text={text} key={i} />)}</div><LineButton position="section-3" />
  </section>;
}
function Differences() {
  return <section className="lp-section lp-differences" id="difference"><Heading text={s[3][0]} />{[s[3][1], s[3][3], s[3][4]].map((text, i) => <article className="lp-point" key={i} data-anim="point"><span className="lp-number">{i + 1}</span><h3><Typeset text={clean(text.split("\n")[0]).replace(/^[①②③]\s*/, "")} /></h3><div className="lp-point-photo" data-anim="wipe"><Photo src={[diffExercise, diffDining, sofa][i]} alt={["箱にしまった運動靴と、片づけたダンベルとマット（イメージ）", "外食のテーブル（イメージ）", "オーナーがお客様とお話ししている様子"][i]} /></div><P text={text.split("\n").slice(1).join("\n")} />{i === 0 && <P text={s[3][2]} className="lp-aside" />}</article>)}<aside className="lp-ear"><h3><Typeset text={s[3][5].split("\n")[0]} /></h3><div className="lp-ear-photos" data-anim="pair"><Photo src={ear} alt="耳に小さな粒を貼っている様子" /><Photo src={earSide} alt="粒を貼った耳" /></div><P text={s[3][5].split("\n").slice(1).join("\n")} /></aside></section>;
}
const caseHighlights = ["体重だけでなく体脂肪率も下がって", "体重もウエストも変化して"];
const kana = (text: string) => text.replaceAll("ヶ", "か");
function Records() {
  return <section className="lp-section lp-records" id="records"><Heading text={s[4][0]} />{[[caseOneBefore, caseOneAfter], [caseTwoBefore, caseTwoAfter]].map(([before, after], i) => {
    const lines = s[4][i + 1].split("\n");
    const record = beforeAfterCases[i];
    const [weight, ...others] = record.metrics;
    return <article className="lp-case" key={i}>
      <blockquote><Typeset text={lines.slice(2).join("\n")} /></blockquote><P text={lines[0]} className="lp-case-person" />
      <Comparison before={before} after={after} who={lines[0]} />
      <div className="lp-case-weight"><Result text={lines[1]} /><p className="lp-case-range">{weight.label} <span>{weight.before}</span><i aria-hidden="true">▸</i><span>{weight.after}</span></p></div>
      <dl className="lp-metrics" data-anim="count">{others.map(metric => {
        const [, amount, unit] = metric.change.match(/^-([\d.]+)(.+)$/) ?? [];
        return <div key={metric.label}><dt>{metric.label}</dt><dd className="lp-metric-change"><span>−</span><b data-count>{amount}</b><span>{unit}</span></dd><dd className="lp-metric-range">{metric.before}<i aria-hidden="true">▸</i>{metric.after}</dd></div>;
      })}</dl>
      <div className="lp-case-comment">{record.comment.map((text, j) => <p key={j}>{kana(text).split(caseHighlights[i]).flatMap((part, k) => k === 0 ? [part] : [<strong className="lp-marker" data-anim="marker" key={k}>{caseHighlights[i]}</strong>, part])}</p>)}</div>
    </article>;
  })}<div className="lp-mini-cases">{s[4][3].split("\n").map(line => <article key={line}><p>{line.split("　")[0]}</p><Result text={line.split("　")[1]} /></article>)}</div><P text={s[4][4]} /><LineButton position="section-5" /></section>;
}
function TempleStory() {
  // 1段落目（お寺の娘）と6番目（悩みを話せる場所）は、お寺の短い答えがある入口では先に読んでいるので、無い入口（Threads・−10kg）だけに出す
  return <section className="lp-temple" id="temple"><div className="lp-temple-banner" data-anim="banner"><Photo src={sky} /><div className="lp-th"><Heading text={s[5][0]} /></div><div className="lp-ad"><Heading text={templeChapterTitle} /></div></div><div className="lp-section"><div className="lp-prose">{s[5].slice(1, 8).map((text, i) => <P text={text} key={i} className={i === 0 || i === 5 ? "lp-th" : ""} />)}<div data-anim="wipe"><Photo src={room} className="lp-room" alt="最林寺の中にあるAnandahの部屋" /></div><P text={s[5][8]} className="lp-story-intro" /></div></div></section>;
}
const stepsFrom = (text: string) => text.split("\n").slice(1).join("\n").split(/(?=[①②③④])/).filter(Boolean).map(step => step.trim().replace(/^[①②③④]\s*/, "").replace(/\n[　 ]+/g, "\n"));
function Experience() {
  return <section className="lp-experience" id="experience"><div className="lp-section lp-experience-top"><Heading text={s[6][0]} /><div className="lp-offer-card"><Price text={s[6][1]} /></div></div><div className="lp-section"><Heading text={s[6][2].split("\n")[0]} /><ol className="lp-steps" data-anim="list">{stepsFrom(s[6][2]).map((text, i) => <li key={i} style={{ transitionDelay: `${i * 140}ms` }}><span className="lp-step-number" aria-hidden="true">{i + 1}</span><P text={text} /></li>)}</ol><LineButton position="section-7" /><div className="lp-reservation"><h3><Typeset text={s[6][4].split("\n")[0]} /></h3><ol>{stepsFrom(s[6][4]).map((text, i) => <li key={i}><span className="lp-number" aria-hidden="true">{i + 1}</span><P text={text} /></li>)}</ol></div></div></section>;
}
function Questions() {
  return <section className="lp-section lp-faq" id="faq"><Heading text={s[7][0]} />{s[7].slice(1).map((text, i) => {
    const lines = text.split("\n");
    const end = lines.findIndex(line => !line.startsWith("**"));
    return <details key={i} open={i === 0}><summary><span className="lp-question-letter">Q.</span><span><Typeset text={clean(lines.slice(0, end).join("\n")).replace(/^Q\. /, "")} /></span><span className="lp-toggle" aria-hidden="true" /></summary><div className="lp-answer"><span className="lp-answer-letter">A.</span><P text={lines.slice(end).join("\n")} /></div></details>;
  })}</section>;
}
function Closing() {
  return <section className="lp-closing"><div className="lp-section"><Heading text={s[8][0]} particles /><p className="lp-text lp-closing-quote" data-anim="quote"><span><Typeset text={s[8][1]} /></span></p><P text={s[8][2]} /><P text={s[8][3]} /><div className="lp-offer-card"><Price text={s[8][4]} /><LineButton position="section-9" /></div></div></section>;
}
function Access() {
  const lines=s[9][0].split("\n");
  return <section className="lp-section lp-access" id="access"><Heading text="アクセス" /><Photo src={temple} alt="最林寺の正面" /><div className="lp-address"><p>{lines.slice(0,2).join("\n")}</p><p>{lines.slice(2,4).join("\n")}</p><p>{lines[4]}</p><p>{lines.slice(5).join("\n")}</p></div><iframe title="最林寺内 Anandahの所在地" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.6330405352337!2d138.26049419999998!3d34.89056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601a4f85adbfa935%3A0x7d525ec99e5c359!2z44Ki44OK44Oz44OA77yIQW5hbmRhaO-8ieiIsOOBpOOBvOODgOOCpOOCqOODg-ODiOOCteODreODsw!5e0!3m2!1sja!2sjp!4v1735061614740!5m2!1sja!2sjp" width="100%" height="300" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="lp-map-link" href="https://www.google.com/maps/search/?api=1&query=静岡県藤枝市下藪田322最林寺" target="_blank" rel="noopener noreferrer">Googleマップで見る</a></section>;
}
export function LandingPage() {
  return <main className="lp-shell"><style dangerouslySetInnerHTML={{ __html: adEntryCss }} /><script dangerouslySetInnerHTML={{ __html: heroPreload }} /><header className="lp-header"><Image src={logo} alt="" sizes="36px" /><span><small>{s[9][0].split("\n")[0]}</small>Anandah</span><details className="lp-menu"><summary>メニュー</summary><nav aria-label="ページ内の移動">{menu.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav></details></header><Hero /><Concerns /><Profile /><Differences /><Records /><TempleStory /><Experience /><Questions /><Closing /><Access /><footer className="lp-footer"><p>{s[10][0].split("\n")[0]}</p><p><a href="/lp/tokushoho">特定商取引法に基づく表記</a>｜<a href="/lp/privacy">プライバシーポリシー</a></p></footer><StickyLineButton /><Motion /></main>;
}
