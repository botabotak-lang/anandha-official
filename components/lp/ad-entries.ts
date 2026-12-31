import type { StaticImageData } from "next/image";
import treatment from "@/public/images/lp/shoot_treatment_washitsu.jpg";

// 広告ごとの、LPの入口（開いてすぐの写真と文）の一覧。入口より下は、どの広告から来ても同じ（12/31 窪田さん）。
// 入口を足すとき：この一覧に1件足す（写真は public/images/lp/ に置いて import）。広告のリンクは /lp?src=<mark>。ほかのファイルは直さない。
//   - 一覧の1件目が、印の無い /lp の入口。
//   - mark は英小文字・数字・ハイフン。"th" は Threads が使っているので使わない（threads-source.ts）。
//     広告のリンクには小文字のまま入れる（大文字だと1件目の入口になる）。
//   - 写真は横長（今の写真と同じくらいの縦横比）。縦長だと、開いてすぐの画面が写真で埋まる。
//   - campaign は LINEボタンの行き先の印（c=）。予約アプリが受け取れるのは英小文字・数字・-_ の32文字まで。「th-」で始めない（Threadsとして数えられる）。
export type AdEntryContent = {
  /** 広告のリンクに付ける印（/lp?src=<mark>）。1件目は印なし＝null */
  mark: string | null;
  /** Clarity の「entry」に入る名前 */
  name: string;
  /** LINEボタンの印。null なら環境変数のURLのまま（ig-2612） */
  campaign: string | null;
  photo: StaticImageData;
  photoAlt: string;
  /** 見出し。"record" は sections[0] の見出し（何度もダイエットに…4か月−10kg。）を、そのままの組み方で出す */
  title: string | "record";
  /** 何のお店かの1行。2つ目を大きく・マーカーにする。placeFirst なら見出しの上に置く */
  place: [string, string];
  placeFirst?: boolean;
  lead?: string;
  /** 見出しに数字が無い入口だけに入れる */
  result?: string;
  person: string;
  /** お寺の短い答え。入れた入口では、下のお寺の章から重なる段落を外す */
  temple?: { title: string; text: string[] };
};

export const adEntries: AdEntryContent[] = [
  // 広告A「藤枝市のお寺でダイエット？」（印なし）
  {
    mark: null, name: "temple", campaign: null,
    photo: treatment, photoAlt: "最林寺の和室で、オーナーの窪田佑美がお客様の耳に施術をしている様子",
    title: "藤枝市のお寺で\nダイエット？",
    place: ["最林寺の中・女性専用の", "耳つぼ体験"],
    lead: "静かな和室で、\n伴走型の1対1ダイエット。",
    result: "4か月で−10kg",
    person: "60kg → 50kg・オーナー本人",
    temple: {
      title: "なぜ、お寺の中でサロンを？",
      text: [
        "私は、お寺の娘として\n生きてきました。\n何かの形でお寺に貢献したい。",
        "私は、このサロンを、\nダイエットをお伝えするだけでなく、\n通われた方がゆっくりと\n悩みを話せる場所にしたい。\nそう思って、日々お客様と\n向き合っています。",
      ],
    },
  },
  // 広告B「何度もダイエットに失敗してきた私が、運動なしで4か月−10kg。」
  {
    mark: "10kg", name: "10kg", campaign: "ig-2612-10kg",
    photo: treatment, photoAlt: "最林寺の和室で、オーナーの窪田佑美がお客様の耳に施術をしている様子",
    title: "record",
    place: ["最林寺の中・女性専用の", "耳つぼ体験"],
    placeFirst: true,
    person: "60kg → 50kg・オーナー本人",
  },
];

// 印つきの入口の出し分け（<html data-lp-src="印"> は threads-source.ts が付ける）。印が無いときは lp.css のまま
const marked = adEntries.filter((entry): entry is AdEntryContent & { mark: string } => entry.mark !== null);
export const adEntryCss = marked.map(({ mark, temple }) => {
  const on = `html[data-lp-src="${mark}"] .lp-shell`;
  return [
    `.lp-shell .lp-ad[data-entry="${mark}"],${on} .lp-ad[data-entry="default"]{display:none}`,
    `${on} .lp-ad[data-entry="${mark}"]{display:block}`,
    // お寺の短い答えが無い入口では、下のお寺の章を、見出しも段落も省かずに出す
    temple ? "" : `${on} .lp-temple .lp-th{display:block}${on} .lp-temple .lp-ad{display:none}`,
  ].join("");
}).join("");
export const markedEntries = Object.fromEntries(marked.map(({ mark, name, campaign, photo }) => [mark, { name, campaign, photo: photo.src }]));
export const defaultEntry = { name: adEntries[0].name, campaign: adEntries[0].campaign, photo: adEntries[0].photo.src };
