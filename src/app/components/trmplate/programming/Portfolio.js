"use client"
import ProjectCard from "@/app/components/module/ProjectCard/ProjectCard";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"
import { Autoplay } from "swiper/modules";
import { HiOutlineArrowLongRight } from "react-icons/hi2" // تغییر جهت آیکون

export default function Portfolio({ projects }) {

    return (
        <div className="container py-20">
            {/* header */}
            <div className="container flex items-center gap-5" style={{ padding: 0 }}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="172.565"
                    height="8"
                    viewBox="0 0 172.565 8"
                    className="hidden md:block"
                >
                    {/* SVG جهت نمایش درست در LTR بازتاب داده شد */}
                    <g id="Group_5243" data-name="Group 5243" transform="translate(0 0)">
                        <path
                            id="Path_1906"
                            data-name="Path 1906"
                            d="M0,0H141"
                            transform="translate(0 0)"
                            fill="none"
                            stroke="#173372"
                            strokeWidth="8"
                        />
                        <path
                            id="Path_1898"
                            data-name="Path 1898"
                            d="M28.565,0H0"
                            transform="translate(144 0)"
                            fill="none"
                            stroke="#ff9436"
                            strokeWidth="8"
                        />
                    </g>
                </svg>

                <div className="container mx-auto flex items-center justify-between z-10 py-4" style={{ padding: 0 }}>
                    <span className="text-third text-2xl font-medium">
                        Successful Programming Projects 
                        <span className="text-black font-light text-xl hidden md:inline-block px-2">|</span>
                        <span className="text-gray-600 text-base hidden md:inline-block">From dream to reality with Tivan</span>
                    </span>
                </div>
            </div>

            {/* portfolio boxes */}
            <div className="relative py-20 container">
                <Swiper
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: true,
                    }}
                    modules={[Autoplay]}
                    spaceBetween={40}
                    slidesPerView={1.2}
                    breakpoints={{
                        640: { slidesPerView: 1.5 },
                        768: { slidesPerView: 2.5 },
                        1024: { slidesPerView: 3.5 },
                        1280: { slidesPerView: 4.5 },
                    }}
                    dir="ltr" // اطمینان از جهت‌گیری اسلایدر
                >
                    {projects.map((project) => (
                        <SwiperSlide key={project._id}>
                            <ProjectCard project={project} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex justify-center items-center">
                <Link href={"/portfolios"} className="flex justify-between items-center group hover:bg-black hover:border-black transition-all hover:text-white py-2 px-6 border-2 rounded-full gap-10">
                    <p className="text-lg">View More Projects</p>
                    {/* اصلاح جهت انیمیشن آیکون برای LTR */}
                    <HiOutlineArrowLongRight className="text-3xl transition-all group-hover:translate-x-2" />
                </Link>
            </div>
        </div>
    )
}
