import Link from "next/link";
import { Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <FadeIn>
          <SectionHeading
            title="今度こそ、リバウンドしない体へ。私たちと一緒に始めませんか？"
            align="center"
          />
        </FadeIn>
        
        <FadeIn delay={0.1}>
        <p className="mt-10 text-lg md:text-xl leading-relaxed text-text max-w-2xl mx-auto font-bold">
          「変わりたい」と思った今が、スタートのタイミングです。
          <br className="hidden md:block" />
          まずはLINE、またはお電話でお気軽にご予約ください。あなたにお会いできるのを心より楽しみにしています。
        </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="mt-10 text-sm md:text-base text-text-muted font-medium border border-border rounded-2xl px-6 py-3 max-w-xl mx-auto">
            ※ 当サロンは<strong className="text-text font-bold">女性のお客様専用</strong><span className="inline-block">となっております。</span><br className="hidden md:block" />ただし、男性はご紹介の方のみ<span className="inline-block">お受けしております。</span>
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-6">
          <ButtonLink
            href="https://lin.ee/bbJLZFe"
            label="LINEで予約する"
            description="24時間受付"
            variant="line"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto min-w-[320px] !py-6 !text-xl shadow-2xl"
          />
          <ButtonLink
            href="tel:090-5626-2380"
            label="電話で予約する"
            description="9:00-21:00 / 日曜(要予約)"
            variant="primary"
            icon={Phone}
            className="w-full md:w-auto min-w-[320px] !py-6 !text-xl shadow-2xl"
          />
        </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t-2 border-border p-3 md:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.1)] animate-in slide-in-from-bottom duration-500">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-2 flex-1">
          <ButtonLink
            href="https://lin.ee/bbJLZFe"
            label="LINE予約"
            variant="line"
            target="_blank"
            className="px-2 py-3 text-base font-bold rounded-xl shadow-none"
          />
          <ButtonLink
            href="tel:090-5626-2380"
            label="電話予約"
            variant="primary"
            icon={Phone}
            className="px-2 py-3 text-base font-bold rounded-xl shadow-none"
          />
        </div>
        <Link
          href="https://www.instagram.com/anandah_diet/?igsh=MWVyaXhuZ2RrM3A1ZQ%3D%3D#"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center size-11 rounded-xl bg-stone-100 border border-border transition-colors hover:bg-stone-200"
          aria-label="Instagramを開く"
        >
          <img
            src="/images/Instagram.webp"
            alt="Instagram"
            className="size-5"
          />
        </Link>
      </div>
    </div>
  );
}
