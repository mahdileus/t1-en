"use client";

import { FaMapPin, FaRegEnvelope, FaPhoneAlt } from "react-icons/fa";
import { PiTelegramLogo, PiInstagramLogo, PiYoutubeLogo, PiEnvelopeSimpleLight } from "react-icons/pi";

const ContactInfo = () => {
  return (
    <section className="container mx-auto py-20 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-primary mb-4">Get in Touch</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We’d love to hear from you. Whether you have a project in mind or just want to learn more about our services, our team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition" />
                <input type="email" placeholder="Email Address" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition" />
              </div>
              <input type="text" placeholder="Subject" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition" />
              <textarea placeholder="Your Message" rows={5} className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition"></textarea>
              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-secondery transition duration-300 shadow-lg shadow-primary/20">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details & Social */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-primary text-white p-10 rounded-3xl h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <FaMapPin className="text-secondery text-xl mt-1 shrink-0" />
                    <p className="leading-relaxed text-gray-200">Noor Tower, 3rd Floor, Unit 1105, Vali-e-Asr St, Tehran, Iran.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaPhoneAlt className="text-secondery text-xl shrink-0" />
                    <p className="text-gray-200">+98 912 345 6789</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaRegEnvelope className="text-secondery text-xl shrink-0" />
                    <p className="text-gray-200">info@tivan-company.com</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-12">
                <p className="text-sm text-gray-300 mb-4 uppercase tracking-widest">Connect with us</p>
                <div className="flex gap-5 text-3xl">
                  <PiInstagramLogo className="hover:text-secondery cursor-pointer transition" />
                  <PiTelegramLogo className="hover:text-secondery cursor-pointer transition" />
                  <PiYoutubeLogo className="hover:text-secondery cursor-pointer transition" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
