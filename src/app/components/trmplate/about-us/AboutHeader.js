export default function AboutHeader() {
  return (
    <section className="mt-32 py-10 font-yekan-bakh md:mt-36 md:py-14">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 text-justify lg:order-1">
            <span className="mb-4 inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              درباره تیوان
            </span>

            <h1 className="text-center text-3xl font-extrabold leading-[1.7] text-primary md:text-right md:text-4xl">
              شرکت آرین تجارت تیوان
            </h1>

            <p className="mt-5 text-sm leading-8 text-gray-700 md:text-base md:leading-9">
              شرکت تیوان با تخصص در ارائه خدمات دیجیتال مارکتینگ، طراحی وب‌سایت
              اختصاصی و برنامه‌نویسی حرفه‌ای، به کسب‌وکارها کمک می‌کند تا در فضای
              آنلاین بدرخشند. ما با استفاده از جدیدترین فناوری‌های روز دنیا از
              جمله Next.js، Python، .NET، React، Node.js، PHP، Laravel و
              وب‌سایت‌ها و اپلیکیشن‌هایی سریع، امن، کاربرپسند و بهینه برای
              موتورهای جستجو طراحی و توسعه می‌دهیم. خدمات تیوان شامل طراحی سایت
              شرکتی و فروشگاهی، توسعه نرم‌افزارهای تحت وب، سئو و بهینه‌سازی،
              تبلیغات گوگل و شبکه‌های اجتماعی، طراحی رابط کاربری و تجربه کاربری،
              تولید محتوا و مشاوره تخصصی دیجیتال مارکتینگ است. افتخار ما این است
              که در کنار اجرای پروژه‌های متعدد در ایران، در بازارهای بین‌المللی
              از جمله کانادا و آلمان نیز نمونه‌کارهای موفقی داشته‌ایم و همواره
              رضایت کامل مشتریان خود را جلب کرده‌ایم. تیم تیوان با تعهد، تخصص و
              خلاقیت، راهکارهایی ارائه می‌دهد که باعث افزایش ترافیک، بهبود رتبه
              گوگل و رشد فروش شما می‌شود. هدف ما این است که شریک دیجیتال قابل
              اعتماد شما باشیم و با استفاده از استراتژی‌های نوین، مسیر موفقیت
              آنلاین شما را هموار کنیم.
            </p>
          </div>

          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="flex w-full items-center justify-center rounded-[2rem] border border-gray-100 bg-white/80 p-10 shadow-lg shadow-gray-200/70 backdrop-blur-3xl md:p-14">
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
