
import ArrowRight from "@/assets/arrow-right.svg"
import SpringImage from "@/assets/spring.png"
import StartImage from "@/assets/star.png"
import { motion ,  useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React from "react";

export const CallToAction = () => {
  const sectionRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const transformY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] overflow-x-clip">
      <div className="container">
        <div className="max-w-[540px] mx-auto relative">
          <h2 className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter
        bg-gradient-to-b from-black to-[#001E82] text-transparent bg-clip-text mt-6">Sing up for free today</h2>
          <p className="text-center text-[22px] leading-[30px] text-[#010D3E] tracking-tight mt-6 mb-12">Celebrate the joy of accomplishment with an app deginte to
            track your progress and motivate yours efforts
          </p>
          <div className="flex justify-center">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn inline-flex gap-1">Learn More <span><ArrowRight
              width={20}
              height={20}
            /></span> </button>
          </div>
          <motion.img
            src={StartImage.src}
            alt="Start"
            width={360}
            height={360}
            className="hidden md:block absolute  -left-[340px] -top-[137px]"
            style={{
            translateY: transformY
          }}
          />
          <motion.img
            src={SpringImage.src}
            alt="Spring"
            width={360}
            height={360}
            className="hidden md:block absolute -right-[331px] -top-[19px]"
            style={{
            translateY: transformY
          }}
          />
        </div>
      </div>
    </section>
  );
};
