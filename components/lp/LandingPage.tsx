import Image from "next/image";
import { Fragment } from "react";
import { sections } from "./content";
import { LineButton, StickyLineButton } from "./LineButton";
import treatment from "@/public/images/lp/treatment-scene.webp";
import owner from "@/public/images/lp/owner_circle.png";
import beforeAfter from "@/public/images/lp/before-after.jpg";
import consultation from "@/public/images/lp/flow_2.webp";
import front from "@/public/images/lp/treatment_front.jpg";
import ear from "@/public/images/lp/solution.jpg";
import caseOne from "@/public/images/lp/case-01-card-v6.jpg";
import caseTwo from "@/public/images/lp/case-02-card-v6.jpg";
import temple from "@/public/images/lp/sairinji-front.webp";
import room from "@/public/images/lp/feature-temple.webp";

const photos: Record<string, { src: typeof treatment; alt: string }> = {
  "1:2": { src: treatment, alt: "和室で耳に施術している様子" },
  "3:0": { src: owner, alt: "オーナーの窪田佑美" },
  "3:8": { src: beforeAfter, alt: "窪田佑美の時期の異なる写真" },
  "4:2": { src: front, alt: "耳に小さな粒を貼る施術の様子" },
  "4:4": { src: consultation, alt: "サロンで相談している様子" },
  "4:5": { src: ear, alt: "耳に貼った肌色のテープ" },
  "5:1": { src: caseOne, alt: "40代前半のお客様の記録カード" },
  "5:2": { src: caseTwo, alt: "40代後半のお客様の記録カード" },
  "6:0": { src: temple, alt: "最林寺の正面外観" },
  "6:8": { src: room, alt: "最林寺の建物" },
  "7:0": { src: consultation, alt: "カウンセリングの様子" },
};

function InlineText({ text }: { text: string }) {
  return <>{text.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part)}</>;
}

function Copy({ text, section, index }: { text: string; section: number; index: number }) {
  const lines = text.split("\n");
  const headingCount = lines.findIndex(line => !line.startsWith("**") || !line.endsWith("**"));
  const count = headingCount === -1 ? lines.length : headingCount;
  const heading = lines.slice(0, count).map(line => line.slice(2, -2)).join("\n");
  const rest = lines.slice(count).join("\n");
  const Tag = section === 1 ? "h1" : index === 0 ? "h2" : "h3";
  return <div className={`lp-copy ${text.startsWith("※") ? "lp-note" : ""}`}>
    {heading && <Tag>{heading}</Tag>}
    {rest && <p><InlineText text={rest} /></p>}
  </div>;
}

export function LandingPage() {
  return <main className="lp-shell">
    {sections.map((blocks, i) => {
      const section = i + 1;
      if (section === 11) return <footer className="lp-footer" key={section}>
        <p>{blocks[0].split("\n")[0]}</p>
        <p><a href="/lp/tokushoho/">特定商取引法に基づく表記</a>｜<a href="/lp/privacy/">プライバシーポリシー</a></p>
      </footer>;
      return <section className={`lp-section lp-section-${section}`} key={section}>
        {blocks.map((block, index) => {
          const photo = photos[`${section}:${index}`];
          return <Fragment key={index}>
            {block.includes("［ LINEで体験の日時を選ぶ ］") ? <>
              <LineButton position={`section-${section}`} id={section === 1 ? "lp-first-line" : undefined} />
              {block.split("\n").length > 1 && <Copy text={block.split("\n").slice(1).join("\n")} section={section} index={index} />}
            </> : <Copy text={block} section={section} index={index} />}
            {photo && <Image className={`lp-photo ${section === 3 && index === 0 ? "lp-portrait" : ""}`} src={photo.src} alt={photo.alt} sizes="(max-width: 560px) 100vw, 520px" priority={section === 1} loading={section === 1 ? "eager" : "lazy"} />}
          </Fragment>;
        })}
        {section === 10 && <iframe title="最林寺内 Anandahの所在地" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.6330405352337!2d138.26049419999998!3d34.89056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601a4f85adbfa935%3A0x7d525ec99e5c359!2z44Ki44OK44Oz44OA77yIQW5hbmRhaO-8ieiIsOOBpOOBvOODgOOCpOOCqOODg-ODiOOCteODreODsw!5e0!3m2!1sja!2sjp!4v1735061614740!5m2!1sja!2sjp" width="100%" height="320" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
      </section>;
    })}
    <StickyLineButton />
  </main>;
}
