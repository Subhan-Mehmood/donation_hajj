import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            We’re here to help. Whether you have questions about donations,
            applications, or general inquiries — reach out and we’ll respond
            promptly.
          </p>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition">
            <Mail className="h-12 w-12 mx-auto text-blue-600 mb-4" />
            <h2 className="text-xl font-semibold text-gray-800">Email</h2>
            <p className="text-gray-600 mt-2">support@donationapp.org</p>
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
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Message
              </label>
              <textarea
                placeholder="Type your message here..."
                rows="5"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
