import React from "react";
import { Mail, Phone, MapPin, Clock, Info, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      {/* Main Content */}
      <Header/>
      <div className="flex-grow py-16 px-6 relative">
        <div className="max-w-5xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold text-indigo-700 mb-2 tracking-wide">
              Contact Us
            </h1>
            <p className="text-lg text-blue-700 max-w-2xl mx-auto">
              We’re here to help. Whether you have questions about donations,
              applications, or general inquiries — reach out and we’ll respond
              promptly, Insha’Allah.
            </p>
          </div>

          {/* Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition">
              <Mail className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800">Email</h2>
              <p className="text-gray-600 mt-2">support@givewithhaji.org</p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition">
              <Phone className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800">Phone</h2>
              <p className="text-gray-600 mt-2">+92 300 1234567</p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition">
              <MapPin className="h-12 w-12 mx-auto text-red-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800">Office</h2>
              <p className="text-gray-600 mt-2">
                123 Donation Street, Lahore, Pakistan
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition">
              <Clock className="h-12 w-12 mx-auto text-yellow-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-800">
                Working Hours
              </h2>
              <p className="text-gray-600 mt-2">Mon–Fri: 9AM – 6PM</p>
              <p className="text-gray-600">Sat: 10AM – 4PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-xl rounded-3xl p-10 border border-gray-100">
            <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
              Send Us a Message
            </h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  placeholder="Type your message here..."
                  rows="5"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ></textarea>
              </div>

              {/* Styled Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 
                           text-white py-3 rounded-lg font-semibold 
                           shadow-md hover:from-indigo-700 hover:to-blue-700 
                           transform hover:-translate-y-0.5 hover:shadow-lg 
                           transition-all duration-200 ease-in-out"
              >
                Send Message
              </button>
            </form>

            {/* Extra Info */}
            <div className="mt-8 flex items-start space-x-3 bg-indigo-50 p-4 rounded-lg border border-indigo-200">
              <Info className="h-6 w-6 text-indigo-600 mt-1" />
              <p className="text-gray-700 text-sm leading-relaxed">
                We usually reply within{" "}
                <span className="font-semibold">24–48 hours</span>. For urgent
                matters, please reach out via phone. All queries related to{" "}
                <span className="text-indigo-600 font-semibold">
                  donations, seekers, or technical support
                </span>{" "}
                are welcome.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
