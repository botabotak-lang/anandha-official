"use client";
import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Keep every element visible by default, including without JavaScript and in full-page captures.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("lp-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".lp-heading, .lp-point, .lp-case, .lp-step-icon").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
