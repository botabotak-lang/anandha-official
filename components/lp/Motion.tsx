"use client";

import { useEffect } from "react";
import type { AnandhaLpWindow } from "./threads-source";

// Adds `.lp-js` to the shell so hidden start states apply only when this script runs,
// then marks [data-anim] elements `.is-in` once they enter the viewport.
// Numbers marked [data-count] count up from 0 to the value already in the HTML.
export function Motion() {
  useEffect(() => {
    const shell = document.querySelector<HTMLElement>(".lp-shell");
    const menu = document.querySelector<HTMLDetailsElement>(".lp-menu");
    const closeMenu = (event: Event) => { if (menu && (event.target as HTMLElement).closest("a")) menu.open = false; };
    menu?.addEventListener("click", closeMenu);
    if (!shell || !("IntersectionObserver" in window)) return () => menu?.removeEventListener("click", closeMenu);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const first = document.getElementById("lp-first-line");
    const sticky = shell.querySelector<HTMLElement>(".lp-sticky");
    // 広告から来た方の入口は最初のボタンまでが長いので、1画面目の文を過ぎたら固定バーを出し、最初のボタンが見えている間は引っ込める。Threadsから来た方は今までどおり最初のボタンを過ぎてから（12/31）
    const adCopy = (window as AnandhaLpWindow).__anandhaLp?.threads ? null : [...shell.querySelectorAll<HTMLElement>(".lp-ad-copy")].find(el => el.getClientRects().length > 0) ?? null;
    let stickyObserver: IntersectionObserver | undefined;
    if (reduced && !adCopy) return () => menu?.removeEventListener("click", closeMenu);
    if (first && sticky) {
      const passed = new Map<Element, boolean>();
      let firstVisible = false;
      stickyObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          passed.set(entry.target, !entry.isIntersecting && entry.boundingClientRect.top < 0);
          if (entry.target === first) firstVisible = entry.isIntersecting;
        }
        sticky.classList.toggle("is-shown", !firstVisible && !!(passed.get(adCopy ?? first) || passed.get(first)));
      });
      stickyObserver.observe(first);
      if (adCopy) stickyObserver.observe(adCopy);
    }
    if (reduced) {
      // 動きを減らす設定でも、1画面目の注記が固定バーに隠れないようにする（広告から来た方だけ）
      shell.classList.add("lp-sticky-js");
      return () => { menu?.removeEventListener("click", closeMenu); stickyObserver?.disconnect(); shell.classList.remove("lp-sticky-js"); };
    }
    shell.classList.add("lp-js");

    const countUp = (el: HTMLElement) => {
      const final = el.textContent ?? "";
      const target = Number(final.replace(/,/g, ""));
      if (!Number.isFinite(target)) return;
      const decimals = (final.split(".")[1] ?? "").length;
      const comma = final.includes(",");
      const duration = 1100;
      let start = 0;
      const step = (now: number) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / duration);
        const value = target * (1 - Math.pow(1 - t, 3));
        const text = value.toFixed(decimals);
        if (el.textContent === final && t > 0.5) return;
        el.textContent = t === 1 ? final : comma ? Number(text).toLocaleString("ja-JP") : text;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      // If frames are throttled (background tab), still end on the real value.
      window.setTimeout(() => { el.textContent = final; }, duration + 400);
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add("is-in");
        if (el.dataset.count !== undefined) countUp(el);
        el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        observer.unobserve(el);
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    shell.querySelectorAll<HTMLElement>("[data-anim]").forEach(el => observer.observe(el));
    return () => { menu?.removeEventListener("click", closeMenu); observer.disconnect(); stickyObserver?.disconnect(); shell.classList.remove("lp-js"); };
  }, []);
  return null;
}
