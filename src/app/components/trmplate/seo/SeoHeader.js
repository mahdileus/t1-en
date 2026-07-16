import Image from "next/image";

export default function SeoHeader() {
  return (
    <section className="mt-32 w-full py-10 md:mt-36 md:py-14">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-1 lg:order-1">
            <div className="mb-5 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              SEO Services
            </div>

            <h1 className="text-center text-3xl font-extrabold leading-[1.7] text-primary md:text-left md:text-4xl">
              Professional & Fundamental SEO to Boost Your Google Rankings
            </h1>

            <div className="mt-5 space-y-4 text-left text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              <p>
                SEO (Search Engine Optimization) refers to the process of optimizing 
                a website for search engines. In simple terms, SEO is a collection of 
                methods and techniques that help your website achieve higher rankings 
                in Google search results and other search engines.
              </p>

              <p>
                When a user searches for phrases like "buy running shoes" or 
                "professional website design" on Google, a well-optimized website 
                appears in the top results, which can significantly increase your 
                traffic and sales.
              </p>

              <p>
                If you want your website to be more visible in Google search results 
                and attract more targeted customers, Tivan’s SEO services—through 
                keyword research, improving site structure, producing SEO-optimized 
                content, and professional link building—will pave the way for your growth.
              </p>
            </div>
          </div>

          <div className="order-2 lg:order-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white/80 p-4 shadow-lg shadow-gray-200/70 backdrop-blur-3xl md:p-6">
              <div className="flex items-center justify-center">
                <Image
                  src="/images/seo-2.png"
                  width={500}
                  height={500}
                  alt="Professional Website SEO"
                  className="h-auto max-w-full select-none object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
