// Updated HomePage.js with improved content
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header positioned absolutely over hero section */}
      <div className="relative">
        <Header />
        
        {/* Hero Section - with negative margin to overlap header */}
    <section 
  className="relative min-h-screen flex items-center bg-[length:100%_100%] bg-no-repeat bg-center -mt-20"
  style={{ backgroundImage: "url('/images/exit.jpg')" }}
>
  {/* Dark overlay for readability */}
  <div className="absolute inset-0 bg-black/50" />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
    <div className="max-w-2xl lg:-ml-[243px]">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-3 
                     text-white lg:text-black">
        Give the Gift of a <span className="font-bold">Sacred Journey</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 leading-relaxed 
                    text-white lg:text-black">
        Your generosity paves the way for seekers to reach Makkah & Madinah 
        with dignity, faith, and peace of heart.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
        <Link
          to="/donor/login"
          className="bg-yellow-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full 
                     font-semibold hover:bg-amber-600 transition-all duration-200 text-center"
        >
          Donate Now
        </Link>
        <Link
          to="/seeker/login"
          className="bg-yellow-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full 
                     font-semibold hover:bg-amber-700 transition-all duration-200 text-center"
        >
          Seeking Help
        </Link>
      </div>
    </div>
  </div>
</section>

      </div>

      {/* Mission Section */}
    <section
  className="py-20 bg-white bg-cover bg-center bg-no-repeat relative"
  style={{
    backgroundImage: "url('/images/bubbles.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundAttachment: "fixed"
  }}
>
  {/* Overlay like first section for consistency */}
  <div className="absolute inset-0 bg-white/70"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
    <div>
      <h2 className="text-4xl font-bold text-gray-900 mb-6">
        Our Mission: Making Sacred Journeys Possible
      </h2>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        Every believer longs to stand in the holy cities, yet financial struggles often hold them back. Our platform bridges the gap—connecting compassionate donors with seekers whose only barrier is resources.
      </p>
      <p className="italic text-amber-700 text-lg font-medium">
        "With your support, a dream becomes a sacred reality, fulfilled with dignity and gratitude."
      </p>
    </div>

    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-lg bg-gray-200">
      <img
        src="/images/man.jpg"
        alt="Mission"
        className="w-full h-full object-cover"
      />
    </div>
  </div>
</section>

      {/* Stats Section */}
      <section  style={{ backgroundImage: "url('/images/gate.jpg')" }} className="py-20 bg-cover bg-no-repeat relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["3,200+", "Pilgrims Supported"],
              ["$1.2M+", "Blessings Shared in Donations"],
              ["18+", "Nations United in Giving"],
              ["100%", "Funds Distributed with Transparency"],
            ].map(([stat, label]) => (
              <div
                key={stat}
                className="bg-white backdrop-blur-sm p-6 sm:p-8 text-center rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-2">{stat}</div>
                <p className="text-gray-700 font-medium text-xs sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
    
<section 
  className="py-20 bg-gray-50 bg-cover bg-center bg-no-repeat relative flex items-center"
  style={{
    backgroundImage: "url('/images/bubbles.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundAttachment: "fixed"
  }}
>
  <div className="absolute inset-0 bg-white/70"></div>
  
  <div className="relative z-10 w-full">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our process is transparent, simple, and fair. Every donation is carefully directed to genuine seekers through our four-step journey.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[

            [
            "Application by Seeker", 
            "Pilgrims share their stories and circumstances, which are carefully reviewed with empathy and fairness."
          ],
          
          [
            "Donor Extends a Hand", 
            "Compassionate donors select their contribution, knowing every amount carries eternal reward."
          ],
        
          [
            "Funds Distributed Transparently", 
            "Contributions are allocated with complete fairness and accountability, ensuring genuine needs are met."
          ],
          [
            "Journey to the Sacred Lands", 
            "With your help, seekers fulfill their dream of Hajj or Umrah, carrying prayers for those who supported them."
          ],
        ].map(([title, desc], i) => (
          <div key={i} className="text-center bg-white/90 backdrop-blur-sm p-6 lg:p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mx-auto mb-6 text-amber-700 font-bold text-xl md:text-2xl shadow-md border-2 border-amber-300">
              {i + 1}
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 leading-tight">
              {title}
            </h3>
            <p className="text-gray-700 text-sm md:text-base italic leading-relaxed line-height-loose">
              {desc}
            </p>
          </div>
        ))}
      </div>
      
      {/* Additional Information Section */}
      <div className="mt-16 text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Choose Our Platform?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 font-bold text-lg">✓</span>
              </div>
              <h4 className="font-semibold text-gray-900 text-lg">100% Transparent</h4>
              <p className="text-gray-600 text-sm">
                Track every step of your contribution. From donation to distribution, we ensure complete clarity so you know the exact impact of your generosity.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">🛡️</span>
              </div>
              <h4 className="font-semibold text-gray-900 text-lg">Secure & Trusted</h4>
              <p className="text-gray-600 text-sm">
                Our platform uses bank-level security and is trusted by thousands worldwide. Your donations and personal data remain completely safe with us.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">💝</span>
              </div>
              <h4 className="font-semibold text-gray-900 text-lg">Maximum Impact</h4>
              <p className="text-gray-600 text-sm">
                Your gift goes directly to those in need. By minimizing costs, we ensure your donation creates the greatest spiritual and practical impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Stories Section */}
<section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Stories of Hope</h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Behind every donation is a story of hope. These are the heartfelt journeys of seekers and the kindness of donors who made their sacred dreams possible.
      </p>
    </div>
    
    {/* Testimonials grid stays unchanged */}
    {/* ... */}
    
    {/* Bottom CTA */}
    <div className="text-center mt-16">
      <p className="text-gray-600 mb-6 text-lg">
        Want to create your own story of hope?
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to={'/seeker/login'} className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
          Start Your Journey
        </Link>
        <Link to={'/donor/login'} className="bg-white hover:bg-orange-500 hover:text-white text-amber-600 border-2 border-amber-600 px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
          Help Someone Else
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto text-center bg-[#9e8a71] backdrop-blur-sm rounded-2xl p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-gray-800">
              Become the reason someone steps into the sacred cities.
            </h2>
            <p className="text-lg sm:text-xl mb-8 text-white opacity-90 max-w-2xl mx-auto">
              Your generosity can unlock the doors of Makkah & Madinah for a believer in need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/donor/login"
                className="bg-white text-amber-800 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all duration-200 inline-block shadow-lg"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Be Part of the Family</h2>
          <p className="text-gray-600 mb-2">
            Stay connected with a community of hope, faith, and generosity.
          </p>
          <p className="text-amber-600 italic mb-8 font-medium">
            "Together, we turn aspirations into sacred journeys."
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            <button className="bg-stone-400 text-white px-6 py-3 rounded-r-full hover:bg-stone-500 transition-all duration-200 font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
