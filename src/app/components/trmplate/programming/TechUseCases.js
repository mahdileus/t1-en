import { SiNextdotjs, SiLaravel, SiPhp, SiMongodb } from "react-icons/si";

const techs = [
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    iconColor: "text-gray-900",
    description: "The best choice for fast, modern, and SEO-driven websites.",
    businesses: ["Corporate", "E-commerce", "Online Platforms"],
    backDesc:
      "Next.js is one of the top frameworks for custom web design and modern development. It significantly increases site speed, optimizes for search engines, and provides an excellent user experience. Corporate sites, online stores, and digital platforms built with Next.js offer high performance and easy scalability for future growth.",
  },
  {
    name: "Laravel",
    Icon: SiLaravel,
    iconColor: "text-red-600",
    description: "Suitable for large-scale websites and complex backend applications.",
    businesses: ["Corporate", "Online Services", "Multi-user Platforms"],
    backDesc:
      "Laravel is a powerful framework for web programming and custom web design. This technology is ideal for large websites, online services, and multi-user platforms. With Laravel, you can build secure, fast, and scalable websites perfectly tailored to complex business requirements and modern web applications.",
  },
  {
    name: "PHP",
    Icon: SiPhp,
    iconColor: "text-blue-600",
    description: "A flexible solution for a wide range of websites and forms.",
    businesses: ["E-commerce", "News/Media", "Corporate"],
    backDesc:
      "PHP is a flexible and popular programming language for custom web design and development. It is well-suited for e-commerce, news sites, and corporate businesses. With its high customizability, you can implement any necessary feature, optimize the site's performance, and ensure it is fully prepared for search engine optimization.",
  },
  {
    name: "MERN Stack",
    Icon: SiMongodb,
    iconColor: "text-green-600",
    description: "Ideal for modern web applications and SPAs.",
    businesses: ["Online Platforms", "Web Apps", "Startups"],
    backDesc:
      "The MERN Stack, consisting of MongoDB, Express, React, and Node.js, is perfect for developing modern web applications and Single Page Applications (SPAs). It allows for the design of interactive, fast, and professional websites that meet all online business needs. This stack enables the creation of custom, highly scalable digital solutions.",
  },
];

export default function TechUseCases() {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="container">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Technologies
          </span>

          <h2 className="mx-auto max-w-3xl text-2xl font-extrabold leading-[1.7] text-primary md:text-3xl">
            Technologies & Use Cases for Your Business
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {techs.map(({ name, Icon, iconColor, description, businesses, backDesc }) => (
            <div
              key={name}
              tabIndex={0}
              className="group h-[360px] outline-none [perspective:1200px] sm:h-[380px]"
            >
              <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-lg shadow-gray-200/60 [backface-visibility:hidden]">
                  <Icon className={`size-14 ${iconColor} md:size-16`} />

                  <h3 className="mt-5 text-lg font-extrabold text-gray-900">
                    {name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {description}
                  </p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {businesses.map((business) => (
                      <span
                        key={business}
                        className="rounded-full bg-secondery/10 px-3 py-1 text-xs font-semibold text-secondery"
                      >
                        {business}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 flex rotate-y-180 flex-col rounded-2xl bg-primary p-5 text-center text-white shadow-lg shadow-primary/20 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="flex min-h-full flex-col justify-center">
                    <h3 className="text-lg font-extrabold">{name}</h3>

                    {/* Changed text-justify to text-left for better English readability */}
                    <p className="mt-4 max-h-[260px] overflow-y-auto text-left text-xs leading-7 text-white/90 sm:text-sm">
                      {backDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
