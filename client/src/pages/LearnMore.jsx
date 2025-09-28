import { Heart, Users, Shield, Globe, Target, BookOpen, Handshake, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function LearnMore() {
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">Who We Are</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-6">
                Give With Haji is a global, faith-driven initiative dedicated to helping Muslims around the world fulfill their lifelong dream of performing Hajj and Umrah. We connect compassionate donors with sincere seekers who face financial barriers on their sacred journey. 
              </p>
              <p className="text-base sm:text-lg  leading-relaxed">
                With a transparent and trustworthy platform, we ensure every contribution transforms into lasting impact — both for seekers and for the donors who share in their reward.
              </p>
              <br />
              <p className="text-base sm:text-lg leading-relaxed">
                Founded on the principles of faith, generosity, and community, Give With Haji is more than just a donation platform. We are a movement that unites believers worldwide, empowering them to make sacred journeys possible for one another.
              </p>
            </div>
            
            {/* Right Logo */}
            <div className="flex justify-center">
              <div className="w-48 sm:w-64 md:w-80 h-48 sm:h-64 md:h-80 flex items-center justify-center">
                <img 
                  src="/images/logo.png" 
                  alt="Islamic Calligraphy" 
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
                  alt="Kaaba" 
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
            
            {/* Right Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-6">
                Our journey began with a simple yet profound question: 
                “How many believers dream of visiting the House of Allah but never get the chance?”
              </p>
              
              {/* Quote Box */}
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border-l-4 border-[#C8A44D] mb-6">
                <p className="text-gray-700 italic text-sm sm:text-base leading-relaxed">
                  "We discovered that millions of Muslims long to perform Hajj or Umrah, 
                  yet financial struggles hold them back. At the same time, countless believers 
                  seek the opportunity to give — gaining both worldly fulfillment and eternal reward."
                </p>
                <br />
                <p className="text-gray-700 italic text-sm sm:text-base leading-relaxed">
                  Give With Haji was created to bridge this gap — connecting generous donors with seekers 
                  in need. Since our beginning, we’ve supported believers across the globe, proving that 
                  faith and generosity know no borders.
                </p>
              </div>
              
              <p className="text-base sm:text-lg  leading-relaxed">
                Every story we encounter inspires us to expand further, building a community where hope, 
                compassion, and sacred journeys are made possible for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-semibold">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-gray-800 mb-2">Our Mission</h2>
          <p className="text-base sm:text-lg text-white mb-8 sm:mb-12 max-w-3xl mx-auto">
            Our mission is to create a transparent, reliable, and impactful system where:
          </p>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 ">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border   hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Donors contribute with full confidence, knowing their funds are used wisely and faithfully.
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border  hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Seekers are treated with dignity, compassion, and fairness at every stage.
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border  hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8A44D] rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Every donation becomes a source of multiplied blessings, transforming lives forever.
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8">Our Core Values</h2>
              
              <div className="space-y-6">
                {[
                  { title: "Trust & Transparency", text: "Every donation is carefully tracked, verified, and reported." },
                  { title: "Fairness & Integrity", text: "Funds are distributed honestly and with equal opportunity for all." },
                  { title: "Global Reach", text: "We serve seekers from diverse nations and communities worldwide." },
                  { title: "Community", text: "Donors and seekers are united as one Ummah, bound by faith and compassion." },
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
                  alt="Kaaba" 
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-8 sm:mb-12">Our Impact So Far</h2>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">120+</div>
              <div className="text-gray-800 font-bold mb-2">Seekers Supported</div>
              <div className="text-sm">from Pakistan, Indonesia, Nigeria, UAE, and beyond.</div>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">$250,000+</div>
              <div className="text-gray-800 font-bold mb-2">Donations Raised</div>
              <div className="text-sm">from generous believers across 20+ countries.</div>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-[#C8A44D]">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#C8A44D] mb-2">18</div>
              <div className="text-gray-800 font-bold mb-2">Countries Reached</div>
              <div className="text-sm">showing that generosity truly knows no borders.</div>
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">Why Choose Us?</h2>
              
              <div className="space-y-6">
                {[
                  { title: "Verified Seekers:", text: "Every applicant goes through a transparent and thorough verification process." },
                  { title: "Secure Donations:", text: "100% of funds go directly to seeker support, with no hidden cuts." },
                  { title: "Clear Reporting:", text: "Donors receive regular updates showing how their generosity is making impact." },
                  { title: "Community Driven:", text: "We believe in collective barakah — every donor and seeker is part of one family." },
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">Together, We Make Sacred Journeys Possible</h2>
              
              <p className="text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Every donation is more than money — it is a key that unlocks the gates of Makkah and Madinah for a believer in need. 
                Your support becomes a lifelong prayer on their lips.
              </p>
              
              <p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                Join us in this mission. Let’s build a legacy of faith, compassion, and unity 
                that will shine for generations to come and on the Day of Judgment.
              </p>
              
              <div className="space-y-3 sm:space-y-4">
                <Link
                  to="/seeker/login"
                  className="block w-full bg-[#C8A44D] text-white text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-[#B8944D] transition-colors duration-300"
                >
                  I Am a Seeker
                </Link>
                <Link
                  to="/donor/login"
                  className="block w-full bg-yellow-500 text-white text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-yellow-600 transition-colors duration-300"
                >
                  I Am a Donor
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
