"use client"
import ProjectCard from "@/app/components/module/ProjectCard/ProjectCard";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"
import { Autoplay } from "swiper/modules";
import { HiOutlineArrowLongRight } from "react-icons/hi2" // Changed icon for LTR

export default function Portfolio({ projects }) {

    return (
        <div className="py-20 container">
            {/* header */}
            <div className="container flex items-center gap-5" style={{ padding: 0 }}>
                {/* SVG adjusted for LTR and visual clarity */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="172.565"
                    height="8"
                    viewBox="0 0 172.565 8"
                    className="hidden md:block"
                >
                    <g id="Group_5243" data-name="Group 5243" transform="translate(-1012.435 -3308)">
                        {/* Path_1898 reversed and adjusted for LTR */}
                        <path
                            id="Path_1898"
                            data-name="Path 1898"
                            d="M0,0H28.565" // Changed from "M28.565,0H0"
                            transform="translate(1012.435 3312)"
                            fill="none"
                            stroke="#ff9436"
                            strokeWidth="8"
                        />
                        {/* Path_1906 adjusted for LTR alignment */}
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
                {/* This container is centered and holds all content */}
                <div className="container mx-auto flex items-center justify-between z-10 py-4" style={{ padding: 0 }}>
                    {/* Translated text and adjusted layout for LTR */}
                    <span className="text-third text-2xl font-medium">
                        Tivan's Successful Websites {/* Translated title */}
                        <span className="text-black font-light text-xl hidden md:inline-block"> |</span> {/* Separator */}
                        <span className="text-gray-600 text-base px-2 hidden md:inline-block">Everything You Ask For</span> {/* Translated subtitle */}
                    </span>
                </div>
            </div>

            {/* portfolio boxes */}
            {/* slider */}
            <div className="relative py-20 container">
                <Swiper
                    autoplay={{
                        delay: 3000, // Slide every 3 seconds
                        disableOnInteraction: true, // Autoplay doesn't stop if user interacts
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

            <div className="flex justify-center items-center">
                {/* Link text translated and icon changed for LTR */}
                <Link href={"/portfolios"} className="flex justify-between items-center group hover:bg-black hover:border-black transition-all hover:text-white py-2 px-6 border-2 rounded-full gap-10">
                    <p className="text-lg">View More Projects</p> {/* Translated link text */}
                    <HiOutlineArrowLongRight className="text-3xl transition-all group-hover:translate-x-2" /> {/* Changed icon and hover effect */}
                </Link>
            </div>
        </div>
    )
}
