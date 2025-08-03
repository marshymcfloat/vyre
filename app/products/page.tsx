"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ProductsPage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Start animation when top of section hits bottom of screen,
    // end when bottom of section hits top of screen.
    offset: ["start end", "end start"],
  });

  // Animate width from 50% of viewport width to 100%
  const windowWidth = useTransform(scrollYProgress, [0, 1], ["50vw", "100vw"]);

  // FIX: Animate height from 20% of viewport height to 100%
  const windowHeight = useTransform(scrollYProgress, [0, 1], ["20vh", "100vh"]);

  return (
    <main>
      {/* 1. The scrollable container */}
      <section ref={sectionRef} className="h-[250vh] w-screen bg-customTeal">
        {/* 2. A wrapper that sticks to the viewport and centers its child */}
        <div className="sticky top-0 h-screen w-screen flex justify-center items-center">
          {/* 3. Your animated element. No more confusing positioning classes! */}
          <motion.div
            style={{ width: windowWidth, height: windowHeight }}
            className="relative flex flex-col justify-center items-center"
          >
            <h1 className="relative z-10 uppercase text-9xl text-white font-gothic text-center font-bold tracking-[50px]">
              vyre
            </h1>
            <p className="relative z-10 text-white font-gothic tracking-[20px] text-1xl font-light uppercase ">
              fuel the rise
            </p>
            <Image
              src={"/VYRE_BG.png"} // Make sure this path is correct
              fill
              alt="bg"
              className="object-cover z-0"
              priority // Good for LCP images
            />
          </motion.div>
        </div>
      </section>

      <section className="h-screen w-screen "></section>
    </main>
  );
}
