"use client";

import GlassIconGrid from "./GlassIconGrid";

export default function ProgrammingHeader() {
  return (
    <section className="mt-32 w-full py-10 md:mt-36 md:py-14">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Custom Development
            </div>

            <h1 className="text-center text-3xl font-extrabold leading-[1.7] text-primary md:text-left md:text-4xl">
              Professional Programming & Custom Web Development Services
            </h1>

            <div className="mt-5 space-y-4 text-left text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              <p>
                In today's digital world, having a professional, custom website or 
                application is the key to any business's success. At Tivan, we focus on
                bespoke web design and development, providing professional programming 
                services that move beyond ready-made templates and are fully 
                tailored to your unique business needs.
              </p>

              <p>
                Our team leverages advanced frameworks and languages such as 
                Next.js, PHP, Laravel, and the MERN Stack to create fast, secure, 
                and responsive websites and applications that offer an exceptional 
                user experience and unique design.
              </p>

              <p>
                Tivan's programming services include custom UI/UX design, powerful 
                backend development, SEO optimization, and project scalability. 
                By choosing Tivan, you gain a professional, secure, and scalable 
                digital solution.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white/80 p-4 shadow-lg shadow-gray-200/70 backdrop-blur-3xl md:p-6">
              <GlassIconGrid />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
