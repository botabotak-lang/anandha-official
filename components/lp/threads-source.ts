// Threadsのプロフィールから来た方（/lp?src=th）の判定を1か所にまとめる（12/10）。
// 判定＝クエリ src=th、または同じタブの sessionStorage に印がある（特商法・プライバシーのページを経由して /lp に戻っても続く）。
// LP_THREADS_BOOT_JS は app/lp/layout.tsx がページの読み込み中にすぐ動かす素のスクリプト。
// 画面の出し分け（広告の入口／今までの入口）は、<html data-lp-src="th"> を見て lp.css の .lp-ad / .lp-th が行う（12/31）。
// 結果を window.__anandhaLp に置き、Pixel・Clarity・LINEボタン（components/lp/LineButton.tsx）はこれを見て分ける。
export const THREADS_SOURCE = "th";
export const THREADS_LINE_CAMPAIGN = "th-pf";
export const LP_SRC_STORAGE_KEY = "anandha-lp-src";

export type AnandhaLpWindow = Window & {
  __anandhaLp?: { threads: boolean; lineUrl: (url: string) => string };
};

// JSが動く前（hydration前）にLINEボタンを押されても目印が th-pf になるよう、クリックを先に受けて href を差し替える。
// lineUrl は LIFF（https://liff.line.me/）のURLのときだけクエリ c を差し替え、それ以外（lin.ee など）や目印なしはそのまま返す。
export const LP_THREADS_BOOT_JS = `(function(){
  var K=${JSON.stringify(LP_SRC_STORAGE_KEY)},T=${JSON.stringify(THREADS_SOURCE)},C=${JSON.stringify(THREADS_LINE_CAMPAIGN)},th=false;
  try{th=new URLSearchParams(location.search).get('src')===T;}catch(e){}
  try{if(th){sessionStorage.setItem(K,T);}else{th=sessionStorage.getItem(K)===T;}}catch(e){}
  if(th)document.documentElement.setAttribute('data-lp-src',T);
  function lineUrl(u){
    if(!th||typeof u!=='string'||u.indexOf('https://liff.line.me/')!==0)return u;
    try{var x=new URL(u);x.searchParams.set('c',C);return x.toString();}catch(e){return u;}
  }
  window.__anandhaLp={threads:th,lineUrl:lineUrl};
  if(th)document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a.lp-line'):null;
    if(!a)return;
    var h=a.getAttribute('href'),n=lineUrl(h);
    if(n!==h)a.setAttribute('href',n);
  },true);
})();`;
