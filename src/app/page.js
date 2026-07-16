export const dynamic = "force-dynamic";

import Navbar from "./components/module/navbar/Navbar";
import AboutUs from "./components/trmplate/index/about-us/AboutUs";
import Contact from "./components/trmplate/index/contact/Contact";
import HeroSection from "./components/trmplate/index/herosection/Herosection";
import Portfolio from "./components/trmplate/index/portfolio/Portfolio";
import Posts from "./components/trmplate/index/posts/Posts";
import Process from "./components/trmplate/index/process/Process";
import Services from "./components/trmplate/index/servvices/Services";
import ArticleModel from "@/models/Article"
import ProjectModel from "@/models/Project"
import Footer from "./components/module/footer/Footer";
import Comments from "./components/trmplate/index/comments/comments";
import connectToDB from "@/configs/db";
import Shape from "./components/trmplate/index/shape/Shape";
import ViewTracker from "./components/trmplate/analytics/ViewTracker";

export default async function Home() {
  await connectToDB();

  const posts = await ArticleModel.find({}).sort({ createdAt: -1 }).limit(8);
  const projects = await ProjectModel.find({}).sort({ createdAt: -1 }).limit(8);

  const serializedPosts = JSON.parse(JSON.stringify(posts));
  const serializedProjects = JSON.parse(JSON.stringify(projects));
  const footerPosts = serializedPosts.slice(0, 4);

  return (
    <div className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <HeroSection />
      <Portfolio projects={serializedProjects} />
      <AboutUs />
      <Services />
      <Contact />
      <Process />
      <Posts posts={serializedPosts} />
      <Comments />
      <Footer posts={footerPosts} />
      <ViewTracker targetType="PAGE" path="/about-us" title="درباره ما" />

    </div>
  );
}

