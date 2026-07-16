export default function AboutHeader() {
  return (
    // حذف کلاس font-yekan-bakh و تنظیم padding برای LTR
    <section className="mt-32 py-10 md:mt-36 md:py-14">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* سمت چپ: توضیحات */}
          <div className="order-2 lg:order-1">
            {/* تغییر تراز متن از md:text-right به md:text-left */}
            <span className="mb-4 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              About Tivan
            </span>

            <h1 className="text-center text-3xl font-extrabold leading-[1.7] text-primary md:text-left md:text-4xl">
              Tivan Aryan Commerce Company
            </h1>

            <p className="mt-5 text-sm leading-8 text-gray-700 md:text-base md:leading-9 text-left">
              Tivan Company, specializing in digital marketing services, custom web
              design, and professional programming, helps businesses shine in the
              online space. We utilize the latest global technologies, including
              Next.js, Python, .NET, React, Node.js, PHP, and Laravel, to design
              and develop websites and applications that are fast, secure, user-friendly,
              and optimized for search engines. Tivan's services encompass corporate
              and e-commerce website design, web application development, SEO and
              optimization, Google and social media advertising, UI/UX design, content
              creation, and expert digital marketing consultation. We are proud to
              have a successful portfolio of projects not only in Iran but also in
              international markets such as Canada and Germany, consistently achieving
              full customer satisfaction. The Tivan team, with its commitment, expertise,
              and creativity, delivers solutions that increase your traffic, improve
              Google rankings, and boost your sales. Our goal is to be your trusted
              digital partner, paving the way for your online success with modern
              strategies.
            </p>
          </div>

          {/* سمت راست: لوگو */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="flex w-full items-center justify-center rounded-[2rem] border border-gray-100 bg-white/80 p-10 shadow-lg shadow-gray-200/70 backdrop-blur-3xl md:p-14">
              {/* SVG لوگو برای LTR تنظیم شد */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="350"
                height="350"
                viewBox="0 0 52.25 59.312"
                role="img"
                aria-label="لوگوی شرکت آرین تجارت تیوان"
                className="h-auto w-56 max-w-full md:w-72"
              >
                <g id="logo" transform="translate(-742.691 -73.077)">
                  <path
                    id="Path_1894"
                    data-name="Path 1894"
                    d="M3750.727,132.389h-19.062V84.241h-13.974V73.077h52.1v8.506h-15.872s0,5.154-3.158,7.52-9.472,1.943-9.472,1.943v14.991h9.44Z"
                    transform="translate(-2975)"
                    fill="#173372"
                  />
                  <path
                    id="Path_1895"
                    data-name="Path 1895"
                    d="M3975.384,189.645v10.708h9.569v28.4h17.239V180h-13.974s-.946,4.758-4.154,7.169S3975.384,189.645,3975.384,189.645Z"
                    transform="translate(-3207.251 -96.367)"
                    fill="#ff9436"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
