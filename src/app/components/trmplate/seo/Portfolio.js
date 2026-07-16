"use client"
import ProjectCard from "@/app/components/module/ProjectCard/ProjectCard";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"
import { Autoplay } from "swiper/modules";
import { HiOutlineArrowLongRight } from "react-icons/hi2" // آیکون برای LTR تغییر کرد

export default function Portfolio({ projects }) {

    return (
        <div className="py-20 container">
            {/* Header */}
            <div className="container flex items-center gap-5" style={{ padding: 0 }}>
                {/* SVG بهینه‌سازی شده برای LTR */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="172.565"
                    height="8"
                    viewBox="0 0 172.565 8"
                    className="hidden md:block"
                >
                    <g id="Group_5243" data-name="Group 5243" transform="translate(-1012.435 -3308)">
                        {/* خط نارنجی اصلاح شده برای LTR */}
                        <path
                            id="Path_1898"
                            data-name="Path 1898"
                            d="M0,0H28.565"
                            transform="translate(1012.435 3312)"
                            fill="none"
                            stroke="#ff9436"
                            strokeWidth="8"
                        />
                        {/* خط آبی */}
                        <path
                            id="Path_1906"
                            data-name="Path 1906"
                            d="M0,0H141"
                            transform="translate(1044 3312)"
                            fill="none"
                            stroke="#173372"
                            strokeWidth="8"
                        />
                    </g>
                </svg>
                
                {/* کانتینر اصلی محتوا */}
                <div className="container mx-auto flex items-center justify-between z-10 py-4" style={{ padding: 0 }}>
                    <span className="text-third text-2xl font-medium">
                        Successful SEO Projects  <span className="text-black font-light text-xl hidden md:inline-block">|</span>
                        <span className="text-gray-600 text-base px-2 hidden md:inline-block">Real Case Studies with Significant Ranking Growth</span>
                    </span>
                </div>
            </div>

            {/* Slider */}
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
                >
                    {projects.map((project) => (
                        <SwiperSlide key={project._id}>
                            <ProjectCard project={project} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* دکمه مشاهده بیشتر */}
            <div className="flex justify-center items-center">
                <Link href={"/portfolios"} className="flex justify-between items-center group hover:bg-black hover:border-black transition-all hover:text-white py-2 px-6 border-2 rounded-full gap-10">
                    <p className="text-lg">View More Projects</p> 
                    <HiOutlineArrowLongRight className="text-3xl transition-all group-hover:translate-x-2" />
                </Link>
            </div>
        </div>
    )
}
