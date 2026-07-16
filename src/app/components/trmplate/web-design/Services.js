import { FaShoppingBag } from "react-icons/fa";
import { IoNewspaperSharp, IoSchoolSharp } from "react-icons/io5";
import { GiFactory } from "react-icons/gi";

const services = [
  {
    title: "E-commerce Website Design",
    description:
      "With Tivan's e-commerce website design, you can sell your products online, integrate secure payment gateways, and provide a seamless shopping experience for your customers. A professional online store not only increases sales but also strengthens your brand credibility.",
    Icon: FaShoppingBag,
  },
  {
    title: "News Website Design",
    description:
      "News websites require high speed, organized design, and rapid content publishing capabilities. The Tivan team designs your news site with an optimized structure, professional categorization, and strong SEO to ensure your news ranks well in Google search results.",
    Icon: IoNewspaperSharp,
  },
  {
    title: "Corporate Website Design",
    description:
      "A professional corporate website represents your brand, services, and achievements. At Tivan, we design your corporate site with a modern look, comprehensive profile pages, and contact sections to increase customer trust and differentiate your brand.",
    Icon: GiFactory,
  },
  {
    title: "Educational Website Design",
    description:
      "If you plan to sell courses or provide online training, an educational website is your best option. Tivan's educational sites are equipped with course management systems, student panels, and the necessary tools to provide a complete experience for both instructors and students.",
    Icon: IoSchoolSharp,
  },
];

export default function Services() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Our Services
          </span>

          <h2 className="text-3xl font-extrabold leading-[1.7] text-primary md:text-4xl">
            Web Design Services
          </h2>

          <p className="mt-5 text-left text-sm leading-8 text-gray-600 md:text-center md:text-base md:leading-9">
            Today, having a professional website is not just an option, but a necessity for every business. Your website is the first point of contact between a customer and your brand, and proper design can boost trust, attract customers, and grow sales. Tivan Company, specializing in WordPress web design, offers a wide range of services to ensure you have a fast, secure, responsive, and fully SEO-optimized website.
          </p>
        </div>

        {/* Services */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="group relative flex h-full flex-col rounded-[2rem] border border-gray-100 bg-white px-5 pb-6 pt-16 text-center shadow-lg shadow-gray-200/50 transition-all duration-300 hover:-translate-y-2 hover:border-secondery/30 hover:shadow-xl hover:shadow-secondery/10 motion-reduce:transform-none motion-reduce:transition-none"
            >
              {/* Icon container - Adjusted to left-1/2 for LTR */}
              <div className="absolute -top-8 left-1/2 flex size-16 -translate-x-1/2 items-center justify-center rounded-2xl bg-secondery/10 text-secondery shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-secondery group-hover:text-white motion-reduce:transform-none">
                <Icon className="size-7" aria-hidden="true" />
              </div>

              <h3 className="text-lg font-extrabold text-primary">
                {title}
              </h3>

              <p className="mt-4 flex-1 rounded-2xl bg-gray-50 p-4 text-left text-sm leading-7 text-gray-600">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Closing content */}
        <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] border border-primary/10 bg-primary/5 px-6 py-7 md:px-10">
          <p className="text-left text-sm leading-8 text-gray-700 md:text-center md:text-base md:leading-9">
            At Tivan, we don't just design a simple website; we create a foundation for your business growth. Whether you have an e-commerce store or are looking for a corporate website, our team uses the latest design and development knowledge to implement a site tailored to your specific needs.
          </p>
        </div>
      </div>
    </section>
  );
}
