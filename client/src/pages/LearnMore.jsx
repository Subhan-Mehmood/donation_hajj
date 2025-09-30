import { Heart, Users, Shield, Globe, Target, BookOpen, Handshake, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useLanguage } from "../contexts/LanguageContext";

export default function LearnMore() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Header Overlay */}
      <section className="relative h-72 sm:h-80 md:h-96 bg-cover bg-center bg-no-repeat">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/easy.jpg')" }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Header positioned on top */}
        <div className="relative z-20">
          <Header />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{t('learnMore.title')}</h1>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">{t('learnMore.whoWeAre')}</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-6">
                {t('learnMore.whoWeAreDesc1')}
              </p>
              <p className="text-base sm:text-lg  leading-relaxed">
                {t('learnMore.whoWeAreDesc2')}
              </p>
              <br />
              <p className="text-base sm:text-lg leading-relaxed">
                {t('learnMore.whoWeAreDesc3')}
              </p>
            </div>
            
            {/* Right Logo */}
            <div className="flex justify-center">
              <div className="w-48 sm:w-64 md:w-80 h-48 sm:h-64 md:h-80 flex items-center justify-center">
                <img 
                  src="/images/logo.png" 
                  alt={t('learnMore.islamicCalligraphy')} 
                  className="w-full h-full object-contain opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Kaaba Image */}
            <div className="flex justify-center">
              <div className="w-64 sm:w-80 md:w-96 h-56 sm:h-64 md:h-80">
                <img 
                  src="/images/kaaba.png" 
                  alt={t('learnMore.kaaba')} 
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
            
            {/* Right Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">{t('learnMore.ourStory')}</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-6">
                {t('learnMoreAdditional.ourJourneyText1')}
              </p>
              
              {/* Quote Box */}
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border-l-4 border-[#C8A44D] mb-6">
                <p className="text-gray-700 italic text-sm sm:text-base leading-relaxed">
                  "{t('learnMoreAdditional.ourJourneyQuote')}"
                </p>
                <br />
                <p className="text-gray-700 italic text-sm sm:text-base leading-relaxed">
                  {t('learnMoreAdditional.ourJourneyQuote2')}
                </p>
              </div>
              
              <p className="text-base sm:text-lg  leading-relaxed">
                {t('learnMoreAdditional.ourJourneyText2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-semibold">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-gray-800 mb-2">{t('learnMore.ourMission')}</h2>
          <p className="text-base sm:text-lg text-white mb-8 sm:mb-12 max-w-3xl mx-auto">
            {t('learnMoreAdditional.missionDesc')}
          </p>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 ">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border   hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {t('learnMoreAdditional.donorsConfident')}
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border  hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {t('learnMoreAdditional.seekersDignity')}
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border  hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {t('learnMoreAdditional.donationsBlessings')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Values Section */}
      <section 
        className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/images/arfa.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Content */}
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8">{t('learnMoreAdditional.coreValues')}</h2>
              
              <div className="space-y-6">
                {[
                  { title: t('learnMoreAdditional.trustTransparency'), text: t('learnMoreAdditional.trustText') },
                  { title: t('learnMoreAdditional.fairnessIntegrity'), text: t('learnMoreAdditional.fairnessText') },
                  { title: t('learnMoreAdditional.globalReach'), text: t('learnMoreAdditional.globalText') },
                  { title: t('learnMoreAdditional.community'), text: t('learnMoreAdditional.communityText') },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[#C8A44D] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                      <p className="text-white text-sm sm:text-base">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Kaaba Image */}
            <div className="hidden md:flex items-center justify-center lg:justify-end">
              <div className="w-56 sm:w-64 md:w-80 h-40 sm:h-52 md:h-64 p-2 sm:p-4">
                <img 
                  src="/images/kaaba.png" 
                  alt={t('learnMore.kaaba')} 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact So Far Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 sm:mb-12">{t('learnMoreAdditional.impactSoFar')}</h2>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">120+</div>
              <div className="text-gray-800 font-bold mb-2">{t('learnMoreAdditional.seekersSupported')}</div>
              <div className="text-sm">{t('learnMoreAdditional.seekersDesc')}</div>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">$250,000+</div>
              <div className="text-gray-800 font-bold mb-2">{t('learnMoreAdditional.donationsRaised')}</div>
              <div className="text-sm">{t('learnMoreAdditional.donationsDesc')}</div>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">18</div>
              <div className="text-gray-800 font-bold mb-2">{t('learnMoreAdditional.countriesReached')}</div>
              <div className="text-sm">{t('learnMoreAdditional.countriesDesc')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Together Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left - Why Choose Us */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">{t('learnMoreAdditional.whyChooseUs')}</h2>
              
              <div className="space-y-6">
                {[
                  { title: t('learnMoreAdditional.verifiedSeekers'), text: t('learnMoreAdditional.verifiedText') },
                  { title: t('learnMoreAdditional.secureDonations'), text: t('learnMoreAdditional.secureText') },
                  { title: t('learnMoreAdditional.clearReporting'), text: t('learnMoreAdditional.clearText') },
                  { title: t('learnMoreAdditional.communityDriven'), text: t('learnMoreAdditional.communityDrivenText') },
                ].map((item, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-sm sm:text-base">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right - Together Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">{t('learnMoreAdditional.togetherTitle')}</h2>
              
              <p className="text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                {t('learnMoreAdditional.togetherText1')}
              </p>
              
              <p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                {t('learnMoreAdditional.togetherText2')}
              </p>
              
              <div className="space-y-3 sm:space-y-4">
                <Link
                  to="/seeker/login"
                  className="block w-full bg-[#C8A44D] text-white text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-[#B8944D] transition-colors duration-300"
                >
                  {t('learnMore.iAmSeeker')}
                </Link>
                <Link
                  to="/donor/login"
                  className="block w-full bg-yellow-500 text-white text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-yellow-600 transition-colors duration-300"
                >
                  {t('learnMore.iAmDonor')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
