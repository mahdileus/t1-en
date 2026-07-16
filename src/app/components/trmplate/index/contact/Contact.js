import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { HiOutlineArrowLongRight } from "react-icons/hi2"; // آیکون برای LTR تغییر کرد

const socialLinks = [
  {
    href: "https://www.instagram.com/t1w.ir/",
    label: "Tivan Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://t.me/09125673763",
    label: "Tivan Telegram",
    icon: FaTelegramPlane,
  },
  {
    href: "https://wa.me/989125673763",
    label: "Tivan WhatsApp",
    icon: FaWhatsapp,
  },
];

export default function Contact() {
  return (
    <section className="container mt-16">
      <div className="grid items-center gap-8 rounded-[2rem] bg-gray-100 px-4 py-8 md:grid-cols-[1fr_0.9fr] md:px-8 lg:px-12 xl:py-10">
        {/* تصویر */}
        <div className="order-2 md:order-1">
          <Image
            src="/images/man-laptop.png"
            alt="Tivan website design and digital marketing consultation"
            width={640}
            height={520}
            className="mx-auto h-auto w-full max-w-[560px] object-contain"
          />
        </div>

        {/* محتوا */}
        <div className="order-1 flex flex-col items-center gap-6 text-center md:order-2 md:items-start md:text-left">
          <p className="inline-flex border-y border-gray-300 px-4 py-2 text-sm font-medium text-third md:text-base">
            The first step to 
            <span className="mx-1 rounded-full bg-[#ecfcfc] px-2 font-bold text-[#39d4df]">
              online success
            </span>
          </p>

          <h2 className="text-2xl font-extrabold leading-10 text-secondery md:text-4xl md:leading-[3.4rem]">
            Tivan,{" "}
            <span className="text-third">
              everything you need for digital success
            </span>
          </h2>

          <p className="text-left text-sm leading-8 text-gray-700 md:text-base md:leading-9">
            Tivan's professional team, with comprehensive expertise in bespoke website design using WordPress and modern frameworks like Next.js and React, programming with PHP, Laravel, and Node.js, and advanced SEO optimization, executes your digital projects from A to Z with high quality and speed. From UI/UX design to web and mobile application development, content creation, and implementing digital marketing strategies, Tivan is with you.
          </p>

          <div className="flex w-full flex-col items-center gap-5 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href="/web-design"
              className="group inline-flex items-center justify-center gap-8 rounded-full border-2 border-primary px-6 py-3 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="text-base font-bold">Get Started</span>
              <HiOutlineArrowLongRight
                className="text-2xl transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <div className="flex flex-col items-center gap-3 sm:items-start">
              <p className="text-sm font-medium text-gray-700">
                Connect with us
              </p>

              <div className="flex items-center gap-3 text-third">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full bg-white transition-colors hover:bg-secondery/10 hover:text-secondery"
                  >
                    <Icon size={22} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
