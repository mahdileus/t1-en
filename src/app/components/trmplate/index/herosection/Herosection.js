import Link from "next/link";
import { HiOutlineArrowLongRight } from "react-icons/hi2"; // جهت آیکون برای LTR تغییر کرد
import { PiDotsNineThin } from "react-icons/pi";
import { FaSquareCheck } from "react-icons/fa6";

export default function HeroSection() {
    return (
        <>
            <div className="container pt-15 md:pt-40 items-center flex flex-col-reverse md:flex md:flex-row justify-between relative">
                <div className="w-[100%] md:w-[50%]">
                    <div className="flex flex-col gap-6 md:gap-10 items-center md:items-start text-center md:text-left">
                        <span className="inline-flex">
                            <h4 className="text-third text-lg md:text-xl py-1 px-4 border-t border-b">
                                THE FIRST STEP TO ONLINE SUCCESS
                            </h4>
                        </span>
                        <h1 className="text-third text-6xl md:text-7xl font-bold">
                            Professional <br /> Website Design
                        </h1>
                        <Link href={"/web-design"} className="flex justify-between group items-center hover:bg-black hover:border-black hover:text-white transition-all py-2 px-6 border-2 rounded-full gap-10">
                            <p className="text-lg">Get Started</p>
                            <HiOutlineArrowLongRight className="text-3xl group-hover:translate-x-2 transition-all" />
                        </Link>
                        <div className="flex justify-center md:justify-start items-center gap-5 pb-3 md:pb-0">
                            <PiDotsNineThin className="text-7xl text-third" />
                            <h4 className="font-medium text-gray-700">
                                <span className="font-bold text-secondery">Tivan</span> | Custom website design <br /> and digital marketing solutions to scale your business.
                            </h4>
                        </div>
                    </div>
                </div>
                <div className="w-[100%] md:w-[50%] select-none rotate-x-180 rotate-z-[180deg] ">
                    <img src="/images/Group-237.png" alt="Hero Illustration" />
                </div>
            </div>

            <div className="container md:-mt-9 mt-0 flex flex-col md:flex-row justify-between items-center mx-auto md:w-[55%] w-[95%] rounded-full bg-third py-2.5 md:py-5 px-6">
                <div className="flex items-center justify-between gap-5 text-white">
                    <div className="bg-[#ecfcfc] p-2.5 md:p-5 rounded-full">
                        <FaSquareCheck className="text-[#21bdbd]" />
                    </div>
                    <h4 className="text-base md:text-lg"> The path to success <br /> starts with the right choice. </h4>
                </div>
                <div className="flex flex-col items-center justify-center mt-4 md:mt-0">
                    <h4 className="text-3xl md:text-5xl font-bold text-secondery">T1</h4>
                    <h4 className="text-white text-base md:text-lg font-bold">Tivan Web Design</h4>
                </div>
            </div>
        </>
    )
}
