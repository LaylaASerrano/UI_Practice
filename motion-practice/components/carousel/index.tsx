"use client"; // required for Next.js to run hooks on the client
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

export default function LogoTicker() {
  const wrapperRef = useRef(null);
  const overflowRef = useRef(null);
  const [overflow, setOverflow] = useState(false);

  // Replace these with actual logo paths
  const logos = [
    "/images/spon1.png",
    "/images/spon2.png",
    "/images/spon3.png",
    "/images/spon4.png",
    "/images/spon5.png",
    "/images/spon6.png",
    "/images/spon7.png",
  ];

  useGSAP(() => {
    if (!wrapperRef.current) return;

    const logoElements = wrapperRef.current.querySelectorAll(".ticker-logo");
    const logoWidth = 200; // adjust spacing between logos
    const totalWidth = logoElements.length * logoWidth;

    // initially position logos in a row
    gsap.set(logoElements, {
      x: (i) => i * logoWidth,
      top: "50%",
      yPercent: -50
    });

    // continuous horizontal movement with seamless loop
    gsap.to(logoElements, {
      duration: 50,
      ease: "none",
      x: `-=${totalWidth}`, // move left instead of right
      modifiers: {
        x: (x) => {
          const xValue = parseFloat(x);
          return `${xValue % totalWidth}px`;
        }
      },
      repeat: -1
    });
  }, []);

  // toggle overflow via React state
  const handleOverflowChange = () => {
    setOverflow(!overflow);
  };

  return (
    <div className="w-screen">
      <label className="flex items-center gap-2 mb-4 px-4">
        <input
          type="checkbox"
          checked={overflow}
          onChange={handleOverflowChange}
          ref={overflowRef}
        />
        Toggle Overflow
      </label>

      <div
        className="wrapper relative w-screen h-40 bg-grey-400"
        style={{ overflow: overflow ? "visible" : "hidden" }}
        ref={wrapperRef}
      >
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="ticker-logo absolute w-32 h-16"
          >
            <Image
              src={logos[i % logos.length]}
              alt={`Logo ${i + 1}`}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}