"use client"; // required for Next.js to run hooks on the client
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


export default function Timeline(){
    const greenbx = useRef(null);
    const bluebx = useRef(null);
    const pinkbx = useRef(null);


    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { duration: 1, ease: "power2.out" } });
        tl.to(greenbx.current, {x: 200})
          .to(bluebx.current, {x: 100})
          .to(pinkbx.current, {rotation: 360});

    }, []);
    return(
        <div>
            <div ref={greenbx} className="w-24 h-24 rounded-md bg-green-500 mt-12"></div>
            <div ref={bluebx} className="w-24 h-24 rounded-md bg-blue-600"></div>
            <div ref={pinkbx} className="w-24 h-24 rounded-md bg-pink-300"></div>
        </div>
    );

}