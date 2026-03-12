
import ArrowRight from "@/assets/arrow-right.svg";
import Logo from "@/assets/logosaas.png";
import Image from "next/image";
import MenuIcone from "@/assets/menu.svg";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="sticky top-0 backdrop-blur-sm z-20">
      <div className="flex bg-black text-white justify-center items-center gap-2 py-3 text-sm">
        <p className="text-white/60 hidden md:block"
        >Streamline your workflow and boost productivity.</p>
        <div className="inline-flex">
          <p>Get Start for Free</p>
          <ArrowRight className="ml-2 h-5" />
        </div>
      </div>
      <div className="py-5">
        <div className="container ">
          <div className="flex items-center justify-between">
            <Image src={Logo} alt="saas logo" height={40} width={40}></Image>
            <MenuIcone className=" h-5 w-5 md:hidden" />
            <nav className="hidden md:flex gap-6 text-black/60 items-center">
              <Link href="/about">About</Link>
               <Link href="/features">Features</Link>
               <Link href="/about">Customers</Link>
               <Link href="/pricing">Updates</Link>
               <Link href="/about">Help</Link>
               <button className="bg-black text-white px-4 tracking-tighter
               py-2 rounded-lg font-medium inline-flex align-items justify-center">Get for free</button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

