"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "./data";

const POSTER = asset("villa-hero-poster.jpg");
const ALT = "Villa terrace at sunset, Tenerife";
const MEDIA = "aspect-[4/5] w-full rounded-2xl border border-white/15 object-cover";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"pending" | "still" | "mobile" | "desktop">("pending");

  useEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- media queries are only known on the client
    setMode(mq("(prefers-reduced-motion: reduce)") ? "still" : mq("(max-width: 600px)") ? "mobile" : "desktop");
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play()?.catch(() => {});
  }, [mode]);

  return (
    <figure className="mx-auto w-full max-w-sm lg:justify-self-end">
      {mode === "pending" || mode === "still" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={POSTER} alt={ALT} width={800} height={1000} fetchPriority="high" className={MEDIA} />
      ) : (
        <video
          ref={ref}
          className={MEDIA}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={POSTER}
          aria-label={ALT}
        >
          {mode === "mobile" ? (
            <source src={asset("villa-hero-mobile.mp4")} type="video/mp4" />
          ) : (
            <>
              <source src={asset("villa-hero.webm")} type="video/webm" />
              <source src={asset("villa-hero.mp4")} type="video/mp4" />
            </>
          )}
        </video>
      )}
      <figcaption className="label mt-3 text-white/70">Concept visualisation</figcaption>
    </figure>
  );
}
