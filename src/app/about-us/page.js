import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import AboutBoxes from "../components/trmplate/about-us/AboutBoxes";
import AboutCounter from "../components/trmplate/about-us/AboutCounter";
import AboutHeader from "../components/trmplate/about-us/AboutHeader";
import Comments from "../components/trmplate/index/comments/comments";
import Shape from "../components/trmplate/index/shape/Shape";

export const metadata = {
  title: "About Us | Tivan Company",
  description:
    "Tivan Company, with a team of experts in web design, SEO, and custom programming, partners with Iranian and international brands to drive digital growth and increase sales.",
  keywords: [
    "About Tivan",
    "Tivan Company",
    "Tivan Team",
    "Web Design",
    "Programming",
    "SEO",
    "Digital Marketing",
    "Tivan Experience",
    "Digital Branding"
  ],
};

export default function AboutUs() {
  return (
    // حذف کلاس font-yekan-bakh برای استفاده از فونت پیش‌فرض انگلیسی
    <section className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <AboutHeader />
      <AboutBoxes />
      <AboutCounter />
      <Comments />
      <Footer />
    </section>
  );
}
