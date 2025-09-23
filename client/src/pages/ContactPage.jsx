import React from "react";
import { Mail, Phone, MapPin, Clock, Send, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header/>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Phone className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            We're here to help. Whether you have questions about donations,
            applications, or general inquiries — reach out and we'll respond
            promptly, Insha'Allah.
          </p>
        </div>
      </section>

      <div className="flex-grow py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="bg-white shadow-lg rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 border">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Email</h2>
              <p className="text-gray-600">support@givewithhaji.org</p>
            </div>
            
            <div className="bg-white shadow-lg rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 border">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Phone</h2>
              <p className="text-gray-600">+92 300 1234567</p>
            </div>
            
            <div className="bg-white shadow-lg rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 border">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Office</h2>
              <p className="text-gray-600">
                123 Donation Street, Lahore, Pakistan
              </p>
            </div>
            
            <div className="bg-white shadow-lg rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 border">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Working Hours
              </h2>
              <p className="text-gray-600">Mon–Fri: 9AM – 6PM</p>
              <p className="text-gray-600">Sat: 10AM – 4PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white shadow-xl rounded-3xl overflow-hidden border">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  Send Us a Message
                </h2>
                <p className="text-blue-100">
                  We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
              </div>

              {/* Form Content */}
              <div className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="What is this about?"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message
                    </label>
                    <textarea
                      placeholder="Type your message here..."
                      rows="6"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-800 transform hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                  </button>
                </form>

                {/* Extra Info */}
                <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-6 w-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-2">Response Time</h4>
                      <p className="text-blue-700 text-sm leading-relaxed">
                        We usually reply within{" "}
                        <span className="font-semibold">24–48 hours</span>. For urgent
                        matters, please reach out via phone. All queries related to{" "}
                        <span className="text-blue-600 font-semibold">
                          donations, seekers, or technical support
                        </span>{" "}
                        are welcome.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ContactPage;