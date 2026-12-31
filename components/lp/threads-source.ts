// Threadsのプロフィールから来た方（/lp?src=th）の判定を1か所にまとめる（12/10）。
// 判定＝クエリ src=th、または同じタブの sessionStorage に印がある（特商法・プライバシーのページを経由して /lp に戻っても続く）。
// LP_THREADS_BOOT_JS は app/lp/layout.tsx がページの読み込み中にすぐ動かす素のスクリプト。
// 画面の出し分け（広告の入口／今までの入口）は、<html data-lp-src="th"> を見て lp.css の .lp-ad / .lp-th が行う（12/31）。
// 広告ごとの入口の印（/lp?src=10kg など。ad-entries.ts の一覧）も同じ仕組みで判定する。Pixel は Threads のときだけ止める（12/31）。
// 結果を window.__anandhaLp に置き、Pixel・Clarity・LINEボタン（components/lp/LineButton.tsx）はこれを見て分ける。
import { defaultEntry, markedEntries } from "./ad-entries";

export const THREADS_SOURCE = "th";
export const THREADS_LINE_CAMPAIGN = "th-pf";
export const LP_SRC_STORAGE_KEY = "anandha-lp-src";

export type AnandhaLpWindow = Window & {
  __anandhaLp?: { threads: boolean; entry: string; photo: string | null; lineUrl: (url: string) => string };
};

// JSが動く前（hydration前）にLINEボタンを押されても目印が th-pf になるよう、クリックを先に受けて href を差し替える。
// lineUrl は LIFF（https://liff.line.me/）のURLのときだけクエリ c を差し替え、それ以外（lin.ee など）や目印なしはそのまま返す。
export const LP_THREADS_BOOT_JS = `(function(){
  var K=${JSON.stringify(LP_SRC_STORAGE_KEY)},T=${JSON.stringify(THREADS_SOURCE)},C=${JSON.stringify(THREADS_LINE_CAMPAIGN)},E=${JSON.stringify(markedEntries)},D=${JSON.stringify(defaultEntry)},th=false,m=null;
  function known(v){return v===T||(typeof v==='string'&&Object.prototype.hasOwnProperty.call(E,v));}
  var q=null,click=false;
  try{var s=new URLSearchParams(location.search);q=s.get('src');click=s.has('fbclid');}catch(e){}
  if(known(q))m=q;
  try{
    if(m){sessionStorage.setItem(K,m);}
    else{
      m=sessionStorage.getItem(K);
      // 印つきの広告のあと、同じタブで印の無い広告（fbclid付き）を押した方は、印なしの入口に戻す
      if(!known(m)||(m!==T&&click)){if(m!==null)sessionStorage.removeItem(K);m=null;}
    }
  }catch(e){}
  th=m===T;
  var en=th?null:(m?E[m]:D),c=th?C:en.campaign;
  if(m)document.documentElement.setAttribute('data-lp-src',m);
  function lineUrl(u){
    if(!c||typeof u!=='string'||u.indexOf('https://liff.line.me/')!==0)return u;
    try{var x=new URL(u);x.searchParams.set('c',c);return x.toString();}catch(e){return u;}
  }
  window.__anandhaLp={threads:th,entry:th?T:en.name,photo:th?null:en.photo,lineUrl:lineUrl};
  if(c)document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a.lp-line'):null;
    if(!a)return;
    var h=a.getAttribute('href'),n=lineUrl(h);
    if(n!==h)a.setAttribute('href',n);
  },true);
})();`;
