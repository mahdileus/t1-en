import Image from "next/image";

export default function WebHeader() {
  return (
    <section className="mt-36">
      <div className="container flex flex-col-reverse items-center justify-between gap-10 md:flex-row md:gap-20">
        <div className="w-full text-left md:w-1/2">
          <h1 className="text-center text-3xl font-extrabold leading-[1.7] text-primary md:text-left md:text-4xl">
            Professional WordPress Web Design
          </h1>

          <p className="mt-5 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
            With years of experience in digital marketing and web development, 
            Tivan Company provides specialized WordPress design services for 
            various businesses. As the world's most popular Content Management 
            System (CMS), WordPress allows you to have a fast, secure, and 
            fully responsive website without limitations. Our team focuses on 
            on-page and off-page SEO, user-friendly design, and site speed 
            optimization to help you achieve higher rankings in Google search 
            results and attract more customers.
            <br />
            <br />
            At Tivan, we don’t just deliver a simple website; we create a platform 
            for your business growth. From e-commerce stores to corporate and 
            educational sites, all projects are implemented uniquely according 
            to your specific requirements. Professional support, training on 
            how to use the WordPress admin panel, and UX optimization solutions 
            are among our other services. If you are looking for a beautiful, 
            fast, and SEO-optimized website, WordPress design by Tivan is your 
            best choice.
          </p>
        </div>

        <div className="flex w-full items-center justify-center rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-lg shadow-gray-200/70 backdrop-blur-3xl md:w-1/2">
          <Image
            className="h-auto w-full max-w-[500px] select-none"
            src="/images/wordpress.png"
            width={500}
            height={500}
            alt="Professional WordPress Web Design"
            priority
          />
        </div>
      </div>
    </section>
  );
}
