import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import Shape from "../components/trmplate/index/shape/Shape";
import SEOProcess from "../components/trmplate/seo/Process";
import SeoHeader from "../components/trmplate/seo/SeoHeader";
import ProjectModel from "@/models/Project"
import Portfolio from "../components/trmplate/seo/Portfolio";
import FAQAccordion from "../components/module/shared/FAQAccordion";

export const metadata = {
  title: "SEO Services & Website Optimization | Tivan Company",
  description:
    "Improve your Google rankings with Tivan's SEO services: expert analysis, technical optimization, link building, content creation, and organic traffic growth.",
  keywords: [
    "SEO",
    "SEO services",
    "website optimization",
    "Google ranking improvement",
    "link building",
    "SEO analysis",
    "on-page SEO",
    "off-page SEO",
    "SEO content creation",
    "Tivan"
  ],
};

const faqs = [
  {
    question: "What is SEO and why is it important for my business?",
    answer:
      "SEO or Search Engine Optimization increases your website's visibility on Google and helps you attract targeted customers.",
  },
  {
    question: "How long does it take to see SEO results?",
    answer:
      "Depending on keyword competition, tangible results are usually visible within 3 to 6 months.",
  },
  {
    question: "Is SEO only useful for e-commerce websites?",
    answer:
      "No, SEO benefits any type of website, including service-based, educational, and news sites, by increasing traffic and customer acquisition.",
  },
  {
    question: "How are keywords selected?",
    answer:
      "Keywords relevant to your products or services are selected by analyzing the market and competitors to ensure maximum ROI.",
  },
  {
    question: "Does content have a significant impact on SEO?",
    answer:
      "Yes, high-quality, relevant content improves your search engine rankings and builds user trust.",
  },
  {
    question: "What is technical SEO and why is it important?",
    answer:
      "Technical SEO covers site speed, URL structure, sitemaps, and mobile-friendliness, all of which search engines use to evaluate your site.",
  },
  {
    question: "Is link building still effective?",
    answer:
      "Yes, high-quality, natural links from reputable websites help improve your search engine rankings.",
  },
];

export default async function Page() {
  // به‌روزرسانی دسته‌بندی به مقدار انگلیسی که در دیتابیس تنظیم شده است
  const projects = await ProjectModel.find({ category: "SEO" })
    .sort({ createdAt: -1 })
    .limit(8);

  return (
    <div className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <SeoHeader />
      <SEOProcess />
      <Portfolio projects={JSON.parse(JSON.stringify(projects))} />
      <FAQAccordion
        faqs={faqs}
        title="Frequently Asked SEO Questions"
        badge="FAQ"
        image="/images/FAQ.png"
        imageAlt="Frequently Asked Questions about SEO Services"
      />
      <Footer />
    </div>
  )
}
