
import logo from "@/assets/logosaas.png"
import Image from "next/image";
import Link from "next/link";
import Xlogo from "@/assets/social-x.svg"
import Instalog from "@/assets/social-insta.svg"
import Youtubelog from "@/assets/social-youtube.svg"
import LinkedInlog from "@/assets/social-linkedin.svg"
import PinLogo from "@/assets/social-pin.svg"


export const Footer = () => {
  return (
    <footer className="bg-black/90 text-[#BCBCBC] text-sm py-12">
      <div className="container mx-auto ">
        <div className="flex flex-col items-center">
          <div className="inline-flex relative befor:content-[''] before:top-2 before:bottom-0 before:blur before:w-full
          before:bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD9B,#C2F0B1,#2FD8FE)] before:absolute
          ">
             <Image src={logo} alt="saas imgae" height={40} width={40} className="relative"></Image>
          </div>
          <nav className="flex gap-6 flex-col md:flex-row items-center mt-10">
            <Link href="/about">About</Link>
            <Link href="/features">Features</Link>
            <Link href="/about">Customers</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">Help</Link>
            <Link href="/about">Careers</Link>
          </nav>
          <div className="flex gap-6 mt-10">
            <Xlogo></Xlogo>
            <Instalog ></Instalog>
            <Youtubelog></Youtubelog>
            <LinkedInlog ></LinkedInlog>
            <PinLogo></PinLogo>
           </div>
            <p className="text-sm text-white/60 mt-10">© 2024 SaaS Company Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
