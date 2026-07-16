import { HiOutlineSquaresPlus } from "react-icons/hi2";

export default function Process() {

    const process = [
        {
            title: "Requirement Analysis",
            desc: "In this stage, our team conducts a deep analysis of your business needs, target audience, and competitive market to determine the best solutions and priorities. This analysis is the foundation of project success.",
            num: "1"
        },
        {
            title: "Expert Consultation",
            desc: "Through consultation meetings, project goals, constraints, and available resources are discussed in detail. The Tivan team optimizes the project path by offering practical suggestions and successful strategies.",
            num: "2"
        },
        {
            title: "Design & Planning",
            desc: "UI/UX design is performed based on needs and modern standards. Additionally, the project roadmap and the choice of appropriate technologies such as WordPress, Next.js, and React are determined.",
            num: "3"
        },
        {
            title: "Development & Execution",
            desc: "Project development begins using the best languages and frameworks. Optimized coding and precise implementation of features ensure the quality and security of the project.",
            num: "4"
        },
        {
            title: "Optimization & Support",
            desc: "After launch, SEO optimization services, continuous technical support, and strategies for increasing sales and digital advertising are provided to help your business grow in domestic and international markets.",
            num: "5"
        },
    ]

    return (
        <div className="container mt-40">
            <div className="flex flex-col lg:flex-row flex-wrap justify-center lg:justify-around gap-4 md:gap-0 items-center w-full">

                {/* Left Title (Adapted for LTR) */}
                <div className="flex items-center justify-center gap-4 text-center lg:text-left w-full lg:w-[20%]">
                    <HiOutlineSquaresPlus className="text-third text-3xl" />
                    <h4 className="text-2xl md:text-3xl font-medium leading-relaxed">
                        <span className="text-secondery">Design Process</span><br />
                        & Implementation
                    </h4>
                </div>

                {/* Steps */}
                <div className="w-full lg:w-[80%]">
                    <div className="flex flex-wrap justify-center gap-6 bg-gray-100 py-8 px-6 md:px-4 rounded-3xl">
                        {process.map((item, index) => (
                            <div key={index} className="relative group w-full sm:w-auto">
                                {/* Tooltip (Description) */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-white text-primary text-sm p-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 w-52 z-10 text-left">
                                    {item.desc}
                                </div>

                                {/* Step Box */}
                                <div className="flex items-center justify-between gap-3 bg-white cursor-pointer py-4 px-3.5 rounded-full group-hover:shadow-md transition-all relative">
                                    <span className="bg-[#fff3f0] text-secondery w-14 h-14 flex items-center justify-center absolute left-0 rounded-full font-medium text-2xl">
                                        {item.num}
                                    </span>
                                    <h4 className="pl-14 pr-4">{item.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}
