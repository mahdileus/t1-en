import Footer from "../components/module/footer/Footer";
import Navbar from "../components/module/navbar/Navbar";
import MapBox from "../components/trmplate/contact-us/MapBox";
import Shape from "../components/trmplate/index/shape/Shape";

export const metadata = {
  title: "Contact Us | Tivan Company",
  description:
    "Contact the Tivan team for consultations on website design, SEO, or custom programming. Get in touch directly with our technical and digital marketing experts.",
  keywords: [
    "Contact Tivan",
    "Website Design Consultation",
    "Project Request",
    "Website Support",
    "SEO Consultation",
    "Connect with Tivan Company",
    "Tivan"
  ],
};

const ContactUs = () => {
  return (
    <div className="overflow-x-hidden">
      <Shape />
      <Navbar />
      <MapBox />
      <Footer />
    </div>
  );
};

export default ContactUs;
