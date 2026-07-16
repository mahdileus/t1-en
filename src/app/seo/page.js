import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import Shape from "../components/trmplate/index/shape/Shape";
import SEOProcess from "../components/trmplate/seo/Process";
import SeoHeader from "../components/trmplate/seo/SeoHeader";
import ProjectModel from "@/models/Project"
import Portfolio from "../components/trmplate/seo/Portfolio";
import FAQAccordion from "../components/module/shared/FAQAccordion";

export const metadata = {
  title: "خدمات سئو و بهینه‌سازی سایت | شرکت تیوان",
  description:
    "افزایش رتبه سایت در گوگل با خدمات سئو تیوان: آنالیز تخصصی، بهینه‌سازی فنی، لینک‌سازی، تولید محتوا و افزایش ورودی ارگانیک.",
  keywords: [
    "سئو",
    "خدمات سئو",
    "بهینه سازی سایت",
    "افزایش رتبه گوگل",
    "لینک سازی",
    "آنالیز سئو",
    "سئو داخلی",
    "سئو خارجی",
    "تولید محتوا سئو شده",
    "تیوان"
  ],
};
const faqs = [
  {
    question: "سئو چیست و چرا برای کسب‌وکار من مهم است",
    answer:
      "سئو یا بهینه‌سازی سایت برای موتورهای جستجو باعث افزایش دیده شدن سایت شما در گوگل و جذب مشتری هدفمند می‌شود.",
  },
  {
    question: "چقدر طول می‌کشد تا نتیجه سئو را ببینم؟",
    answer:
      "بسته به رقابت کلمات کلیدی، معمولاً بین ۳ تا ۶ ماه نتایج ملموس قابل مشاهده است.",
  },
  {
    question: "آیا سئو فقط برای سایت‌های فروشگاهی مفید است؟",
    answer:
      "نه، سئو برای هر نوع سایت، از جمله خدماتی، آموزشی و خبری، باعث افزایش بازدید و جذب مشتری می‌شود.",
  },
  {
    question: "کلمات کلیدی چگونه انتخاب می‌شوند؟",
    answer:
      "با تحلیل بازار و رقبا، کلمات کلیدی مرتبط با محصول یا خدمات شما انتخاب شده تا بیشترین بازده را داشته باشند.",
  },
  {
    question: "آیا محتوا تاثیر زیادی روی سئو دارد؟",
    answer:
      "بله، محتوای باکیفیت و مرتبط باعث افزایش رتبه سایت در گوگل و جلب اعتماد کاربران می‌شود.",
  },
  {
    question: "سئو تکنیکال چیست و چرا مهم است؟",
    answer:
      "سئو تکنیکال شامل سرعت سایت، ساختار لینک‌ها، نقشه سایت و موبایل فرندلی بودن است که موتورهای جستجو آن را بررسی می‌کنند.",
  },
  {
    question: "آیا لینک‌سازی هنوز موثر است؟",
    answer:
      "بله، لینک‌های با کیفیت و طبیعی از سایت‌های معتبر به بهبود رتبه سایت شما کمک می‌کنند.",
  },
];




export default async function page() {
  const projects = await ProjectModel.find({ category: "سئو" })
    .sort({ createdAt: -1 })
    .limit(8);

  return (
    <>
      <Shape />
      <Navbar />
      <SeoHeader />
      <SEOProcess />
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