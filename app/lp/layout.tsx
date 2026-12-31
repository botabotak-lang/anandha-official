import type { Metadata } from "next";
import Script from "next/script";
import "./lp.css";
import { LP_THREADS_BOOT_JS } from "@/components/lp/threads-source";
import { Shippori_Mincho, Zen_Kaku_Gothic_Antique, Lora, Inter } from "next/font/google";
const mincho = Shippori_Mincho({ weight: ["600", "700"], subsets: ["latin"], variable: "--lp-mincho", display: "swap", preload: false });
const sans = Zen_Kaku_Gothic_Antique({ weight: ["500", "700"], subsets: ["latin"], variable: "--lp-sans", display: "swap", preload: false });

const lora = Lora({ weight: ["500"], style: ["normal", "italic"], subsets: ["latin"], variable: "--lp-lora", display: "swap" });
const inter = Inter({ weight: ["500", "700"], subsets: ["latin"], variable: "--lp-inter", display: "swap" });

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LPLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  return <>
    {/* Threadsから来たかの判定。読み込み中にすぐ動かす（next/script の beforeInteractive は root layout 専用のため素の script） */}
    <script id="lp-threads-boot" dangerouslySetInnerHTML={{ __html: LP_THREADS_BOOT_JS }} />
    <div className={`lp-root ${mincho.variable} ${sans.variable} ${lora.variable} ${inter.variable}`}>{children}</div>
    {/* Threadsのプロフィールから来た方（?src=th・同じタブで印あり）のときは Pixel を読み込まない＝PageView・Lead を送らない（12/10 案A） */}
    {pixelId && <Script id="lp-meta-pixel" strategy="afterInteractive">{`
      if(!(window.__anandhaLp&&window.__anandhaLp.threads)){
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
      (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init',${JSON.stringify(pixelId).replace(/</g, "\\u003c")});fbq('track','PageView');
      }
    `}</Script>}
    {clarityId && <Script id="lp-clarity" strategy="afterInteractive">{`
      (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window,document,'clarity','script',${JSON.stringify(clarityId).replace(/</g, "\\u003c")});
      if(window.__anandhaLp&&window.__anandhaLp.threads){clarity('set','src','th');}
      else if(window.__anandhaLp){clarity('set','entry',window.__anandhaLp.entry);}
    `}</Script>}
  </>;
}
