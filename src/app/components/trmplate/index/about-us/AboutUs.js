import { FaSquareCheck } from "react-icons/fa6";

export default function AboutUs() {
    return (
        <div className="container">
            <div className="bg-third relative w-full h-[420px]">
                {/* Main Content Box */}
                <div className="bg-white rounded-3xl p-4 md:p-10 m-8 absolute mt-30 shadow-md md:mx-30">
                    {/* Brand Identifier */}
                    <h4 className="font-sans text-3xl absolute -top-7 left-6 md:text-6xl font-extrabold text-secondery">T1</h4>
                    
                    <span className="text-third text-2xl font-medium">
                        New Projects <span className="text-black font-light text-xl">|</span>
                        <span className="text-gray-600 text-base px-2">Over 100 successful online shops partner with Tivan</span>
                        <span className="bg-[#ecfcfc] p-1 text-sm rounded-full mx-4">
                            <span className="text-[#39d4df] text-xl">10</span> Years of Experience
                        </span>
                    </span>
                    
                    <span className="inline-block mt-6 text-left text-sm md:text-base">
                        Tivan specializes in digital marketing, bespoke website design, and professional programming, helping businesses shine in the online space. We leverage cutting-edge technologies like Next.js, Python, .NET, React, Node.js, PHP, and Laravel to develop fast, secure, user-friendly, and SEO-optimized websites and applications. Our services range from corporate and e-commerce web design and web application development to SEO, Google Ads, social media marketing, UI/UX design, content production, and expert digital marketing consulting.
                        <br /><br />
                        We take pride in our success not only in Iran but also in international markets, including Canada and Germany, consistently ensuring client satisfaction. With dedication, expertise, and creativity, the Tivan team delivers solutions that drive traffic, improve Google rankings, and accelerate sales growth. Our goal is to be your trusted digital partner, smoothing the path to your online success through innovative strategies.
                    </span>

                    {/* Footer Section */}
                    <div className="flex items-center justify-between mt-14 ">
                        <div className="md:flex items-center w-[10%] hidden">
                            <img src="/images/Repeat Grid 21.png" alt="Decoration" />
                        </div>
                        
                        <div className="bg-[#f3f4ff] p-2 md:py-6 md:px-8 md:rounded-full rounded-3xl w-full md:w-[50%]">
                            <div className="flex items-center gap-2.5">
                                <FaSquareCheck className="text-[#21bdbd] text-xl" />
                                <h3 className="font-medium text-2xl text-third">
                                    Where do I <span className="text-secondery">start?</span>
                                </h3>
                            </div>
                            <p className="text-left text-sm mt-2">
                                If you are looking for a bespoke website, a professional application, or an effective strategy to grow your business online, simply contact us or fill out our project request form. After assessing your needs, the Tivan team will propose the best solution and support you through every step of design, development, and marketing.
                            </p>
                        </div>
                        
                        <div className="md:flex hidden items-center w-[15%]">
                            <img src="/images/check.png" alt="Check Icon" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
