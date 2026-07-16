"use client";

import { FaQuoteRight } from "react-icons/fa";
import { Mousewheel, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    name: "Elham Rezaei",
    text: "Collaborating with the Tivan team was truly one of my best work experiences. From UI design to SEO optimization, everything was done precisely, orderly, and professionally. A team with patience, high technical knowledge, and complete dedication to my business growth.",
  },
  {
    name: "Majid Sadeghi",
    text: "We entrusted our online store design project to Tivan and were truly amazed by the results. Using Laravel in the backend and a modern UI design made the site very fast and user-friendly. Thanks to your amazing team!",
  },
  {
    name: "Zahra Gholami",
    text: "One of Tivan's most important features is their unparalleled support. Even after the project was completed, they were responsive and patiently implemented the required changes. They truly give you a sense of trust and security.",
  },
  {
    name: "Ali Kazemi",
    text: "We worked with Tivan for our site's SEO. In less than two months, we had a fantastic leap in Google results. In addition to SEO, they gave us good guidance in the field of digital marketing. I recommend them 100%.",
  },
  {
    name: "Narges Heidari",
    text: "The UI/UX design that the Tivan team did for us was truly professional and user-centric. It caused our conversion rate to increase significantly. Professional behavior and respect for the client's time are their strengths.",
  },
  {
    name: "Reza Abedi",
    text: "Tivan designed a bespoke WordPress website for us that was perfectly aligned with our needs. Although the project was time-consuming, the team was always patiently responsive and implemented every adjustment quickly.",
  },
  {
    name: "Shabnam Taghavi",
    text: "We entrusted website design, SEO, and social media management to Tivan all at once and were truly satisfied. A creative, responsible team that is always learning and aiming for the client's success.",
  },
  {
    name: "Peyman Najafi",
    text: "Backend programming with Node and frontend with React were done by the Tivan team for us. The code quality was high and they also provided precise documentation. They gave us the feeling of working with a truly specialized team.",
  },
];

export default function CommentBox() {
  return (
    <div
      className="h-[290px] w-full overflow-hidden sm:h-[270px]"
      aria-label="Tivan Client Testimonials"
    >
      <Swiper
        direction="vertical"
        slidesPerView={1}
        spaceBetween={16}
        loop
        mousewheel={{
          forceToAxis: true,
          sensitivity: 0.7,
        }}
        navigation={{
          nextEl: "#comments-slider-next",
          prevEl: "#comments-slider-prev",
        }}
        modules={[Mousewheel, Navigation]}
        className="h-full"
      >
        {testimonials.map(({ name, text }) => (
          <SwiperSlide key={name} className="h-full">
            <article className="flex h-full w-full flex-col justify-between rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <FaQuoteRight
                className="mb-3 text-2xl text-secondery"
                aria-hidden="true"
              />

              <blockquote className="flex-1">
                <p className="line-clamp-4 text-left text-sm leading-8 text-gray-700 sm:text-base sm:leading-9">
                  {text}
                </p>
              </blockquote>

              <footer className="mt-4 border-t border-gray-100 pt-4">
                <cite className="text-sm font-bold not-italic text-primary sm:text-base">
                  {name}
                </cite>
              </footer>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
