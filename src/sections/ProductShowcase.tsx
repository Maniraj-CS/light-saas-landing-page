
import porductImage from "@/assets/product-image.png"
import pyramidImage from "@/assets/pyramid.png"
import tubeImage from "@/assets/tube.png"
import Image from "next/image";
import { motion , useScroll , useTransform } from "framer-motion";
import React from "react";


export const ProductShowcase = () => {
  const sectionRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const transformY = useTransform(scrollYProgress, [0, 1], [150, -150]);
  return (
    <section ref={sectionRef} className="bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] py-24 overflow-x-clip">
      <div className="container">
        <div className="max-w-[540px] mx-auto">
          <div className="flex justify-center">
            <div className="tag">
              Boost you productivity
            </div>
          </div>
          <h2 className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter
        bg-gradient-to-b from-black to-[#001E82] text-transparent bg-clip-text mt-6">
            A more effective way to track progress</h2>

          <p className="text-center text-[22px] leading-[30px] text-[#010D3E] tracking-tight mt-6 mb-12">
            Effortless turn your idea into a fully functional product , responsive design
            , Saas website in just a minutes with this template.
          </p>
        </div>
        <div className="relative">
          <Image src={porductImage} alt="Product Image" className="mt-10" />
          <motion.img src={pyramidImage.src} alt="Pyramid Image" 
          width={262}
          height={262}
          className="hidden md:block absolute -right-36 -top-32 " 
          style={{
            translateY: transformY
          }}
          />
          <motion.img src={tubeImage.src} alt="Tube Image"
          width={248}
          height={248}
          className="hidden md:block absolute bottom-24 -left-32 "
          style={{
            translateY: transformY
          }}
           />
        </div>
      </div>
    </section>
  );
};
