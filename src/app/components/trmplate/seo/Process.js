import { HiOutlineSquaresPlus } from "react-icons/hi2"

export default function SEOProcess() {
     const seoprocess = [
        {
            title: "Analysis & Needs Assessment",
            desc: "First, by analyzing the business, competitors, and target market, the website's strengths and weaknesses are identified. This analysis includes keyword research, competitor analysis, technical site status, and user behavior.",
            num: "1"
        },
        {
            title: "Technical Optimization",
            desc: "In this phase, the website's technical structure is improved so that search engines can identify and index it optimally. Aspects such as site speed, mobile version, URL structure, sitemap, and security are checked and corrected.",
            num: "2"
        },
        {
            title: "Content Creation & Optimization",
            desc: "Content is king! Creating valuable, optimized content based on keywords attracts target audiences and keeps them engaged. In this stage, articles, service pages, and product descriptions are expertly written or improved.",
            num: "3"
        },
        {
            title: "Intelligent Promotion",
            desc: "To enhance the site's credibility, we need principled internal and external link building and targeted promotion. This makes search engines recognize your site as a reputable source, thus improving your ranking.",
            num: "4"
        },
        {
            title: "Monitoring & Sales Increase",
            desc: "Using analysis tools, site performance is continuously monitored, and strategies are optimized. This phase focuses on increasing conversion rates, boosting sales, and improving ROI. Google Ads, social media campaigns, and user experience enhancements are among the actions taken here.",
            num: "5"
        },
    ]
    return (
        <>
            {/* SEO process */}
            <div className="container py-40 md:py-28">
                <div className="flex flex-col gap-8 items-center justify-center">
                    <h2 className="text-center text-4xl font-bold text-primary w-full md:w-[40%]">
                        SEO Services & Project Phases
                    </h2>
                    <h4 className="text-lg justify-last-center w-full md:w-[40%] text-left">
                        SEO (Search Engine Optimization) is the process that helps your website rank higher in search results and attract more targeted visitors. This directly contributes to increasing your sales and expanding your brand.
                        At Tivan, we conduct the SEO process in 5 key stages:
                    </h4>
                </div>

                <div className="flex flex-col lg:flex-row flex-wrap justify-center lg:justify-around gap-4 md:gap-0 items-center w-full mt-10">

                    {/* Title on the left */}
                    <div className="flex items-center justify-center gap-4 text-center lg:text-left w-full lg:w-[20%]">
                        <HiOutlineSquaresPlus className="text-third text-3xl" />
                        <h4 className="text-2xl md:text-3xl font-medium leading-relaxed">
                            <span className="text-secondery">Process for Increasing </span><br />
                            Sales & Traffic
                        </h4>
                    </div>

                    {/* Steps */}
                    <div className="w-full lg:w-[80%]">
                        <div className="flex flex-wrap justify-center gap-6 bg-gray-100 py-8 px-6 md:px-10 rounded-3xl">
                            {seoprocess.map((item, index) => (
                                <div key={index} className="relative group w-full sm:w-auto">
                                    {/* Description above each item - Adjusted for LTR */}
                                    <div className="absolute bottom-full left-1/2 translate-x-1/2 mb-3 bg-white text-primary text-sm p-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 w-52 z-10 text-left">
                                        {item.desc}
                                    </div>

                                    {/* Step Box */}
                                    <div className="flex items-center justify-between gap-3 bg-white cursor-pointer py-4 px-3.5 rounded-full group-hover:shadow-md transition-all relative">
                                        {/* Step Number - Adjusted for LTR */}
                                        <span className="bg-[#fff3f0] text-secondery w-14 h-14 flex items-center justify-center absolute left-0 rounded-full font-medium text-2xl">
                                            {item.num}
                                        </span>

                                        <h4 className="pl-14">{item.title}</h4> {/* Adjusted padding for LTR */}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <h4 className="text-lg my-10 text-center w-full md:w-[40%]">
                        By implementing these 5 stages, your website will not only achieve a better position in Google search results but also attract more targeted visitors, ultimately increasing your business's sales and profitability.
                    </h4>
                </div>
            </div>
        </>
    )
}
