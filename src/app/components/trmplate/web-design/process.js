import { HiOutlineSquaresPlus } from "react-icons/hi2";

const processSteps = [
    {
        title: "Needs Assessment & Consultation",
        description:
            "In the first step, the Tivan team holds a consultation session with you to review your needs, goals, and the type of website you envision. This stage lays the foundation for the entire project.",
        number: "1",
    },
    {
        title: "Website Design",
        description:
            "After analyzing needs, the site's structure and initial User Interface (UI/UX) design are created to define the overall look and feel. At this stage, you can review and approve the proposed design.",
        number: "2",
    },
    {
        title: "Development & Programming",
        description:
            "Following design approval, Tivan's technical team begins implementing the site on WordPress. All required features such as e-commerce, user panels, or educational systems are added during this phase.",
        number: "3",
    },
    {
        title: "Optimization & Testing",
        description:
            "The site is optimized for speed, security, and on-page SEO. Technical and user tests are also conducted to ensure everything is error-free and ready for deployment.",
        number: "4",
    },
    {
        title: "Launch & Support",
        description:
            "Finally, the site is launched on your main domain and hosting. Additionally, the Tivan team provides training on managing the site panel and offers professional ongoing support.",
        number: "5",
    },
];

export default function Process() {
    return (
        <section className="py-16 md:py-20">
            <div className="container">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="mb-3 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                        Execution Process
                    </span>

                    <h2 className="text-3xl font-extrabold leading-[1.7] text-primary md:text-4xl">
                        Custom Website Design Steps
                    </h2>

                    <p className="mt-5 text-left text-sm leading-8 text-gray-600 md:text-center md:text-base md:leading-9">
                        By completing the website design stages with Tivan, you will ultimately own a professional, fast, and SEO-optimized website built according to your business needs. This site not only enhances your brand's credibility but also helps you attract more customers and significantly increase your sales. Success in the online space is impossible without a standard website, and Tivan paves this path for you.
                    </p>
                </div>

                <div className="mt-14 grid items-center gap-8 lg:grid-cols-[240px_1fr]">
                    <div className="flex items-center justify-center gap-4 text-center lg:justify-start">
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-third/10 text-third">
                            <HiOutlineSquaresPlus className="size-7" aria-hidden="true" />
                        </span>

                        <h3 className="text-2xl font-extrabold leading-relaxed text-primary md:text-3xl">
                            <span className="text-secondery">Design Process</span>
                            <br />
                            for Custom Websites
                        </h3>
                    </div>
                    <div className="w-full">
                        <div className="flex flex-wrap justify-center gap-6 bg-gray-100 py-8 px-6 md:px-10 rounded-3xl">
                            {processSteps.map(({ title, description, number }) => (
                                <div key={title} className="relative group w-full sm:w-auto">
                                    {/* Tooltip - Adjusted to left-1/2 for LTR */}
                                    <div className="absolute bottom-full left-1/2 translate-x-1/2 mb-3 bg-white text-primary text-sm p-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 w-52 z-10 text-left">
                                        {description}
                                    </div>

                                    <div className="flex items-center justify-between gap-3 bg-white cursor-pointer py-4 px-3.5 rounded-full group-hover:shadow-md transition-all relative">
                                        {/* Step Number - Adjusted absolute positioning for LTR */}
                                        <span className="bg-[#fff3f0] text-secondery w-14 h-14 flex items-center justify-center absolute left-0 rounded-full font-medium text-2xl">
                                            {number}
                                        </span>

                                        <h4 className="pl-14">{title}</h4> {/* Adjusted padding for LTR */}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] border border-primary/10 bg-primary/5 px-6 py-7 md:px-10">
                    <p className="text-left text-sm leading-8 text-gray-700 md:text-center md:text-base md:leading-9">
                        The final result of website design at Tivan is not just a beautiful site, but a powerful online marketing tool. A site where all principles of SEO, user experience, and security are observed, enabling you to shine in Google results and outperform competitors. With our team's continuous support, your path to growth and success in the digital space will be sustainable.
                    </p>
                </div>
            </div>
        </section>
    );
}
