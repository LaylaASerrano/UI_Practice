"use client"; // required for Next.js to run hooks on the client
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function AnimatedBox() {
    // 1. Create a ref for the element you want to animate
    const boxRef = useRef(null);
    const box2Ref = useRef(null);

    // 2. Use the useGSAP hook
    useGSAP(() => {
        gsap.to(boxRef.current, {
        x: 360,          // move 360px to the right
        rotation: 360,   // rotate 360 degrees
        duration: 2,
        ease: "power2.out"
        });
    }, []); // empty dependency array = runs once on mount


    // 3. Attach ref to the element
    return (
        <div
            ref={boxRef}
            className="w-24 h-24 rounded-md bg-blue-600 flex items-center justify-center mt-12"
        >
            
        </div>


    );

}
