"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Sync Lenis with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        return arguments.length ? lenis.scrollTo(value) : lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: document.body.style.transform ? "transform" : "fixed",
    });

    // ✅ Intercept all internal anchor link clicks
    const handleAnchorClicks = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a[href^='#']") as HTMLAnchorElement | null;

      if (anchor && anchor.hash) {
        e.preventDefault(); // prevent default jump

        const id = anchor.hash.substring(1); // remove the #
        const targetEl = document.getElementById(id);
        if (targetEl) {
          lenis.scrollTo(targetEl); // use lenis to scroll smoothly
        }
      }
    };

    document.addEventListener("click", handleAnchorClicks);

    return () => {
      lenis.destroy();
      document.removeEventListener("click", handleAnchorClicks);
    };
  }, []);

  return <div>{children}</div>;
}
