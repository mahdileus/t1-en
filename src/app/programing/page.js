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
  title: "Custom Web & App Development | Tivan Company",
  description:
    "Custom web and app development with Tivan. Programming with Next.js, Node.js, Laravel, React, and professional APIs for enterprise and startup projects.",
  keywords: [
    "Custom Programming",
    "Web Development",
    "App Development",
    "Next.js",
    "React",
    "Node.js",
    "Laravel",
    "API Development",
    "Custom System Design",
    "Tivan"
  ],
};

const faqs = [
  {
    question: "Why should we develop our website with custom programming?",
    answer:
      "Custom web development allows for creating a fully tailored, secure, and fast website. Unlike pre-built templates, a custom website is optimized for your specific business needs and can be scaled with advanced features. It is also highly effective for SEO and organic traffic acquisition.",
  },
  {
    question: "Which languages and frameworks are suitable for custom web development?",
    answer:
      "Depending on the project type and business requirements, languages and frameworks such as Next.js, Laravel, PHP, and the MERN stack are used. These technologies enable the design of fast, modern, responsive, and SEO-optimized websites.",
  },
  {
    question: "Can web programming improve site speed and performance?",
    answer:
      "Yes. Custom development using professional languages and technologies ensures your website loads faster, performs better, and provides a superior user experience. This directly impacts SEO and Google rankings.",
  },
  {
    question: "Which programming language is suitable for e-commerce businesses?",
    answer:
      "For e-commerce sites, we recommend using Next.js or PHP combined with stable databases. These technologies provide robust product management, shopping carts, online payment integration, and SEO optimization to deliver an exceptional user experience.",
  },
  {
    question: "How can a custom website boost SEO?",
    answer:
      "A custom website allows every page to be optimized with SEO best practices, ensures high loading speeds, uses standard URL structures, and features content tailored to your business keywords. These factors significantly improve search engine rankings.",
  },
  {
    question: "Which businesses need custom web development the most?",
    answer:
      "Companies and startups requiring professional, secure, and scalable websites—such as corporate sites, e-commerce stores, online platforms, and web applications—benefit most from custom development.",
  },
  {
    question: "What is the cost and development time for a custom website?",
    answer:
      "While the initial cost of custom web design is higher than using pre-built templates, it provides significant long-term value. Development time depends on project complexity, but custom development ensures all your business requirements are met with the highest quality and SEO standards.",
  },
];

export default async function Page() {
  // به‌روزرسانی دسته‌بندی به مقدار انگلیسی که در دیتابیس تنظیم شده است
  const projects = await ProjectModel.find({ category: "Programming" })
    .sort({ createdAt: -1 })
    .limit(8);

  return (
    <div className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <ProgrammingHeader />
      <ComparisonTable />
      <TechUseCases />
      <Portfolio projects={JSON.parse(JSON.stringify(projects))} />
      <FAQAccordion
        faqs={faqs}
        title="Frequently Asked Programming Questions"
        badge="FAQ"
        image="/images/FAQ.png"
        imageAlt="Frequently Asked Questions about Programming Services"
      />
      <Footer />
    </div>
  )
}
