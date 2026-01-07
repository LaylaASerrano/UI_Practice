"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

export default function StatsBlurb() {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".scramble", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
        duration: 1.2,
        scrambleText: {
          text: "{original}",
          chars: "0123456789",
          revealDelay: 0.3,
        },
        stagger: 0.15,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <p className="text-2xl font-bold font-mono" ref={containerRef}>
      This system processes{" "}
      <span className="scramble">128</span> samples per second with a tolerance of{" "}
      <span className="scramble">0.02</span>%.
    </p>
  );
}
