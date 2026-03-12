
import CheckIcone from "@/assets/check.svg"
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import React from "react";

const pricingTiers = [
  {
    title: "Free",
    monthlyPrice: 0,
    buttonText: "Get started for free",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "2GB storage",
      "Integrations",
      "Basic support",
    ],
  },
  {
    title: "Pro",
    monthlyPrice: 9,
    buttonText: "Sign up now",
    popular: true,
    inverse: true,
    features: [
      "Up to 50 project members",
      "Unlimited tasks and projects",
      "50GB storage",
      "Integrations",
      "Priority support",
      "Advanced support",
      "Export support",
    ],
  },
  {
    title: "Business",
    monthlyPrice: 19,
    buttonText: "Sign up now",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "200GB storage",
      "Integrations",
      "Dedicated account manager",
      "Custom fields",
      "Advanced analytics",
      "Export capabilities",
      "API access",
      "Advanced security features",
    ],
  },
];

export const Pricing = () => {
  return (
    <section className="py-24 bg-white">
       <div className="container">
          <div className="flex flex-col items-center max-w-[540px] mx-auto ">
            <h1 className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter
        bg-gradient-to-b from-black to-[#001E82] text-transparent bg-clip-text mt-6">Pricing</h1>
            <p className="text-center text-[18px] leading-[20px] md:text-[22px] md:leading-[30px] mt-6 text-[#010D3E] tracking-tight mt-6 mb-12"
            >Free forever. Upgrade for unlimited task, better security,
               and exculisive feature </p>
          </div>
          <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-between ">
            {
              pricingTiers.map((tier , index) => (
                <div key={index}
                className={twMerge("flex flex-col card" , tier.inverse && "border-black text-white bg-black")}
                >
                   <div className="flex justify-between">
                    <h3 className={twMerge("text-lg font-bold text-black/50", tier.inverse && "text-white/60")}>{tier.title}</h3>
                    {
                      tier.popular && (
                        <div className="text-sm inline-flex px-4 py-1.5 rounded-xl border border-white/20">
                          <motion.span 
                          animate={{
                            backgroundPositionX:"-100%"
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                            easeType: "loop"
                          }}
                          className="bg-[linear-gradient(to_right,#DD7DDF,#E1CD86,#BBCB92,#71C2EF,#3BFFFF,#DD7DDF,#E1CD86,#BBCB92,#71C2EF,#3BFFFF)] [background-size:200%] text-transparent bg-clip-text font-medium"
                          >Popular</motion.span>
                        </div>
                      )
                    }
                   </div>
                   <div className="flex items-baseline gap-1 mt-[30px]">
                    <span className="text-4x font-bold tracking-tighter leading-none ">${tier.monthlyPrice.toFixed(2)}</span>
                    <span className={twMerge("tracking-tight font-bold text-black/50" , tier.inverse && "text-white/60")}>/month</span>
                   </div>
                    <button className={twMerge("btn btn-primary w-full mt-[30px]", tier.inverse && "text-black/90 bg-white/90")}>{tier.buttonText}</button>
                    <div className="mt-[32px] flex flex-col gap-5">
                      {
                      tier.features.map((feature , featureIndex) => (
                        <p key={featureIndex} className="text-sm flex gap-4">
                          <CheckIcone  className="mr-2 h-5 inline-block" />
                          <span className={twMerge("text-black/70" , tier.inverse && "text-white/70")}>{feature}</span>
                        </p>
                      ))
                    }
                    </div>
                </div>
              ))
            }
          </div>
       </div>
    </section>
  );
};
