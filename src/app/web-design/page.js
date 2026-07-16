import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import Shape from "../components/trmplate/index/shape/Shape";
import ProjectModel from "@/models/Project";
import WebHeader from "../components/trmplate/web-design/webHeader";
import Services from "../components/trmplate/web-design/Services";
import Portfolio from "../components/trmplate/web-design/Portfolio";
import Process from "../components/trmplate/web-design/process";
import FAQAccordion from "../components/module/shared/FAQAccordion";

export const metadata = {
  title: "Custom & Professional Web Design | Tivan Company",
  description:
    "Custom, modern, and responsive web design with Tivan. Corporate, e-commerce, and personal website design using the latest web technologies and strong user experience.",
  keywords: [
    "Custom Web Design",
    "Corporate Website Design",
    "E-commerce Website Design",
    "Professional Web Design",
    "Responsive",
    "UI UX",
    "WordPress",
    "Next.js",
    "React",
    "Tivan",
  ],
};

const faqs = [
  {
    question: "What is the difference between custom web design and using ready-made templates?",
    answer: "Custom web design means everything is built from scratch according to your brand and needs, whereas ready-made templates are limited and usually look like hundreds of other sites. A custom site is unique and offers higher flexibility.",
  },
  {
    question: "Why is custom web design better for SEO?",
    answer: "A custom website is designed from scratch with on-page SEO standards. This means code is lighter, site speed is higher, and page structure is optimized for search engines, increasing your chances of ranking better on Google.",
  },
  {
    question: "How long does custom web design take?",
    answer: "The timeframe depends on the features and type of site, but it usually takes between 3 to 6 weeks. Since all sections are designed and coded from scratch, the quality and results are much higher than ready-made templates.",
  },
  {
    question: "Is it possible to develop and add new features to a custom site?",
    answer: "Yes. One of the biggest advantages of custom web design is that you can easily add new features in the future, such as an online store, an educational system, or a blog section.",
  },
  {
    question: "Is a custom site more secure than a ready-made template?",
    answer: "Yes. In custom design, coding is done based on your requirements while adhering to security principles. Conversely, ready-made templates are usually used by thousands, making them more vulnerable.",
  },
  {
    question: "Does custom web design cost more than ready-made templates?",
    answer: "Initially, custom web design might cost a bit more, but it's a long-term investment. You get a unique, secure, and scalable site that is worth much more than a ready-made template.",
  },
  {
    question: "Do I need support after custom web design?",
    answer: "Yes. Every website needs support for updates, troubleshooting, and SEO optimization. After design, the Tivan team provides support services and training on how to manage your site.",
  },
];

export default async function Page() {
  // Ensure the category name matches your updated database values (e.g., "Web Design")
  const projects = await ProjectModel.find({ category: "Web Design" })
    .sort({ createdAt: -1 })
    .limit(8);

  return (
    <div className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <WebHeader />
      <Services />
      <Portfolio projects={JSON.parse(JSON.stringify(projects))} />
      <Process />

      <FAQAccordion
        faqs={faqs}
        title="Web Design FAQs"
        badge="FAQ"
        image="/images/FAQ.png"
        imageAlt="Web Design Service FAQs"
      />
      <Footer />
    </div>
  );
}
