import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const faqs = [
    {
      question: "How can I make a donation?",
      answer: "You can donate easily through our secure online portal. First Login than Just click 'Donate Now' and follow the steps."
    },
    {
      question: "Is my donation secure?",
      answer: "Yes, we ensure 100% security of all transactions with complete transparency and reporting."
    },
    {
      question: "How do I get updates on my donation?",
      answer: "You’ll receive updates and impact reports via admin on your dashbaord once your donation has been processed."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div 
        className="relative h-[500px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/arfa.jpg')`
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-20">
          <Header />
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white text-center">
            Contact Us
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Contact Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            
            {/* Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Get in touch</h2>
              <p className="text-gray-600 mb-6">
                We're here to answer your questions and support you every step of the way.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Your Name:</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Your Email:</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Subject:</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Message:</label>
                  <textarea
                    name="message"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded h-32 focus:outline-none focus:ring-2 focus:ring-[#C8A44D] focus:border-transparent"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#C8A44D] text-white py-3 rounded font-bold hover:bg-[#b8943f] transition"
                >
                  Send Message
                </button>
              </form>
            </div>
            
            {/* Image / Info */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="/images/start.jpg" 
                alt="Office" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">FAQs</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <span className="text-gray-800 font-medium">{faq.question}</span>
                    {openFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-[#C8A44D]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#C8A44D]" />
                    )}
                  </button>
                  {openFAQ === index && (
                    <p className="mt-2 text-gray-600">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
