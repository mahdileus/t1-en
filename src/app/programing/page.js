import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import Shape from "../components/trmplate/index/shape/Shape";
import ProjectModel from "@/models/Project"
import ProgrammingHeader from "../components/trmplate/programming/programmingHeader";
import ComparisonTable from "../components/trmplate/programming/ComparisonTable";
import TechUseCases from "../components/trmplate/programming/TechUseCases";
import Portfolio from "../components/trmplate/programming/Portfolio";
import FAQAccordion from "../components/module/shared/FAQAccordion";

export const metadata = {
  title: "برنامه‌نویسی اختصاصی وب و اپلیکیشن | شرکت تیوان",
  description:
    "توسعه وب و اپلیکیشن‌های اختصاصی با تیوان. برنامه‌نویسی با Next.js، Node.js، Laravel، React و APIهای حرفه‌ای برای پروژه‌های سازمانی و استارتاپی.",
  keywords: [
    "برنامه نویسی اختصاصی",
    "توسعه وب",
    "توسعه اپلیکیشن",
    "Next.js",
    "React",
    "Node.js",
    "Laravel",
    "API نویسی",
    "طراحی سیستم اختصاصی",
    "تیوان"
  ],
};
const faqs = [
  {
    question: "چرا باید وبسایت خود را با برنامه‌نویسی اختصاصی توسعه دهیم؟",
    answer:
      "طراحی وبسایت اختصاصی با برنامه‌نویسی وب امکان ایجاد سایت کاملاً سفارشی، امن و سریع را فراهم می‌کند. برخلاف قالب‌های آماده، وبسایت اختصاصی برای نیازهای کسب‌وکار شما بهینه‌سازی شده و قابلیت توسعه و افزودن امکانات پیشرفته را دارد. همچنین این نوع طراحی وبسایت برای سئو سایت و جذب ترافیک ارگانیک بسیار مناسب است.",
  },
  {
    question: "چه زبان‌ها و فریم‌ورک‌هایی برای توسعه وبسایت اختصاصی مناسب هستند؟",
    answer:
      "بسته به نوع پروژه و نیاز کسب‌وکار، زبان‌ها و فریم‌ورک‌هایی مانند Next.js، Laravel، PHP و MERN Stack کاربرد دارند. این تکنولوژی‌ها امکان طراحی وبسایت سریع، مدرن، ریسپانسیو و بهینه برای موتورهای جستجو را فراهم می‌کنند.",
  },
  {
    question: "آیا برنامه‌نویسی وب می‌تواند سرعت و عملکرد سایت را بهبود دهد؟",
    answer:
      "بله. توسعه وبسایت اختصاصی با استفاده از زبان‌ها و تکنولوژی‌های حرفه‌ای باعث می‌شود وبسایت شما سریع‌تر بارگذاری شود، عملکرد بالاتری داشته باشد و تجربه کاربری بهتری ارائه کند. این موضوع مستقیماً بر سئو سایت و رتبه‌بندی گوگل تاثیر می‌گذارد.",
  },
  {
    question: "کدام زبان برنامه‌نویسی برای کسب‌وکار فروشگاهی مناسب است؟",
    answer:
      "برای سایت‌های فروشگاهی، استفاده از Next.js یا PHP همراه با بانک اطلاعاتی پایدار توصیه می‌شود. این تکنولوژی‌ها قابلیت مدیریت محصولات، سبد خرید، پرداخت آنلاین و بهینه‌سازی سئو را دارند و تجربه کاربری بی‌نظیری ارائه می‌کنند.",
  },
  {
    question: "چگونه یک وبسایت اختصاصی می‌تواند سئو سایت را تقویت کند؟",
    answer:
      "وبسایت اختصاصی این امکان را می‌دهد که هر صفحه با بهترین روش‌های سئو بهینه‌سازی شود، سرعت بارگذاری بالا داشته باشد، ساختار لینک‌ها استاندارد باشد و محتوای مناسب با کلمات کلیدی کسب‌وکار تولید شود. این ویژگی‌ها باعث افزایش رتبه سایت در نتایج جستجوی گوگل می‌شوند.",
  },
  {
    question: "چه کسب‌وکارهایی بیشتر به طراحی وبسایت اختصاصی نیاز دارند؟",
    answer:
      "شرکت‌ها و استارتاپ‌هایی که نیاز به وبسایت حرفه‌ای، امن و با قابلیت توسعه دارند، مانند وبسایت‌های شرکتی، فروشگاهی، پلتفرم‌های آنلاین و اپلیکیشن‌های تحت وب، بیشترین بهره را از طراحی وبسایت اختصاصی می‌برند.",
  },
  {
    question: "هزینه و زمان توسعه وبسایت اختصاصی چقدر است؟",
    answer:
      "هزینه طراحی وبسایت اختصاصی نسبت به استفاده از قالب آماده بیشتر است، اما ارزش آن در طولانی‌مدت بسیار بالاست. زمان توسعه بسته به پیچیدگی پروژه متفاوت است، اما وبسایت اختصاصی تضمین می‌کند که تمامی نیازهای کسب‌وکار شما با بهترین کیفیت و استانداردهای سئو برطرف شوند.",
  },
];


export default async function page() {
const projects = await ProjectModel.find({ category: "برنامه نویسی" })
  .sort({ createdAt: -1 })
  .limit(8);

    return (
        <>
            <Shape />
            <Navbar />
            <ProgrammingHeader/>
            <ComparisonTable/>
            <TechUseCases/>
            <Portfolio projects={JSON.parse(JSON.stringify(projects))} />
                  <FAQAccordion
                    faqs={faqs}
                    title="سوالات متداول سئو"
                    badge="FAQ"
                    image="/images/FAQ.png"
                    imageAlt="سوالات متداول خدمات سئو"
                  />
            <Footer />
        </>
    )
}