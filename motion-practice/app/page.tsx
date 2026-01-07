"use client";
import AnimatedBox from "@/components/box";
import Timeline from "@/components/timeline";
import BoxTicker from "@/components/carousel";
import ButtonGrid from "@/components/eventButton/eventButt";
import StatsBlurb from "@/components/stats";
export default function Home() {
  return (
    <>
    < AnimatedBox />
    < Timeline />
    < BoxTicker/>
    < StatsBlurb />

    </>
  );
}
