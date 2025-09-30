import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';

const ContactPage = () => {
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const faqs = [
    { question: t('contact.faq1Question'), answer: t('contact.faq1Answer') },
    { question: t('contact.faq2Question'), answer: t('contact.faq2Answer') },
    { question: t('contact.faq3Question'), answer: t('contact.faq3Answer') }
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
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-[300px] sm:h-[400px] lg:h-[500px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/arfa.jpg')` }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-20">
          <Header />
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
            {t('contact.title')}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-gray-50 py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12 lg:mb-16">
            {/* Form */}
            <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 rtl:text-right ltr:text-left break-words">
                {t('contact.getInTouch')}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 rtl:text-right ltr:text-left leading-relaxed break-words">
                {t('contact.description')}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm text-gray-600 mb-1 rtl:text-right ltr:text-left font-medium">
                    {t('contact.yourName')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder={t('contact.namePlaceholder')}
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-2.5 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] text-sm sm:text-base rtl:text-right ltr:text-left rtl:placeholder:text-right ltr:placeholder:text-left"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm text-gray-600 mb-1 rtl:text-right ltr:text-left font-medium">
                    {t('contact.yourEmail')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    dir="ltr"
                    placeholder={t('contact.emailPlaceholder')}
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2.5 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] text-sm sm:text-base text-left placeholder:text-left"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm text-gray-600 mb-1 rtl:text-right ltr:text-left font-medium">
                    {t('contact.subject')}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder={t('contact.subjectPlaceholder')}
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full p-2.5 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C8A44D] text-sm sm:text-base rtl:text-right ltr:text-left rtl:placeholder:text-right ltr:placeholder:text-left"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm text-gray-600 mb-1 rtl:text-right ltr:text-left font-medium">
                    {t('contact.message')}
                  </label>
                  <textarea
                    name="message"
                    placeholder={t('contact.messagePlaceholder')}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-2.5 sm:p-3 border border-gray-300 rounded h-28 sm:h-32 focus:outline-none focus:ring-2 focus:ring-[#C8A44D] text-sm sm:text-base resize-none rtl:text-right ltr:text-left rtl:placeholder:text-right ltr:placeholder:text-left"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C8A44D] text-white py-2.5 sm:py-3 rounded font-bold hover:bg-[#b8943f] transition text-sm sm:text-base"
                >
                  {t('contact.sendMessage')}
                </button>
              </form>
            </div>

            {/* Image / Info */}
            <div className="rounded-lg overflow-hidden shadow-lg h-64 sm:h-80 lg:h-auto">
              <img
                src="/images/start.jpg"
                alt="Office"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 rtl:text-right ltr:text-left">
              {t('contact.faqs')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 sm:pb-4 last:border-b-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex rtl:flex-row-reverse ltr:flex-row items-start gap-3 rtl:text-right ltr:text-left group"
                  >
                    <span className="text-sm sm:text-base text-gray-800 font-medium flex-1 leading-relaxed break-words">
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 mt-0.5">
                      {openFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-[#C8A44D] transition-transform" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#C8A44D] transition-transform" />
                      )}
                    </span>
                  </button>
                  {openFAQ === index && (
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600 rtl:text-right ltr:text-left leading-relaxed break-words">
                      {faq.answer}
                    </p>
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
