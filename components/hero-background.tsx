"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function HeroBackground() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (
      !layer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const multiplier = 0.4;
      const distance = Math.min(
        Math.max(window.scrollY, 0),
        window.innerHeight,
      );

      layer.style.transform = `translate3d(0, ${distance * multiplier}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,246,235,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,246,235,0.05)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div ref={layerRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/assets/hero_background.webp"
          alt=""
          fill
          priority
          className="h-full w-full object-cover object-top scale-105 md:scale-100 md:object-center"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[var(--brand-red)]/80" />
    </div>
  );
}
