
// Updated HomePage.js with proper header positioning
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
  <div className="absolute inset-0 bg-black/40" />
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
    <div className="max-w-2xl text-white lg:-ml-56">
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-black font-serif lg:text-6xl leading-tight mb-2">
        Give the Gift of <span className="text-black font-bold">Hajj & Umrah</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-black mb-6 sm:mb-8 leading-relaxed">
        Your donation helps seekers fulfill their sacred journey with dignity and ease.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
        <Link
          to="/donor/login"
          className="bg-yellow-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-amber-600 transition-all duration-200 text-center"
        >
          Donate Now
        </Link>
        <Link
          to="/seeker/login"
          className="bg-yellow-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-amber-700 transition-all duration-200 text-center"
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
        Every Muslim dreams of performing Hajj or Umrah, but not everyone has
        the means. Our platform connects generous donors with seekers,
        making this dream a reality.
      </p>
      <p className="italic text-amber-700 text-lg font-medium">
        "With your support, we help seekers fulfill their spiritual obligation
        with dignity and ease."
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
              ["3,200+", "Seekers Supported"],
              ["$1.2M+", "Donations Received"],
              ["18+", "Countries Reached"],
              ["100%", "Verified Distribution"],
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
          Our process is transparent, simple, and fair for everyone. We ensure every donation reaches those who need it most through our carefully designed four-step process.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          [
            "Donor Chooses to Donate", 
            "Generous donors decide the amount they want to contribute. Every donation makes a meaningful difference in someone's spiritual journey."
          ],
          [
            "Seeker Applies with Details", 
            "Aspiring pilgrims submit their applications, sharing their stories and financial circumstances. We review each case carefully."
          ],
          [
            "Funds Are Allocated Fairly", 
            "Our system ensures donations are distributed with complete fairness and justice based on genuine need and circumstances."
          ],
          [
            "Seeker Performs Hajj/Umrah", 
            "With your help, seekers fulfill their sacred pilgrimage dreams. Your donation creates lasting impact and spiritual reward."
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
                Every donation is tracked and reported. You can see exactly how your contribution is being used to help fellow believers achieve their pilgrimage dreams.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">🛡️</span>
              </div>
              <h4 className="font-semibold text-gray-900 text-lg">Secure & Trusted</h4>
              <p className="text-gray-600 text-sm">
                Our platform uses bank-level security and is trusted by thousands of donors and seekers worldwide. Your information and donations are completely safe with us.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">💝</span>
              </div>
              <h4 className="font-semibold text-gray-900 text-lg">Maximum Impact</h4>
              <p className="text-gray-600 text-sm">
                Your donation goes directly to those who need it most. We minimize administrative costs to ensure maximum impact for every dollar you contribute.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Stories Section */}
    
{/* Stories Section */}
<section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Stories of Hope</h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        Every donation changes a life. Here are real stories from seekers and donors who found their path to the holy cities.
      </p>
    </div>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {[
        {
          story: "After losing my job, I thought I'd never afford Umrah. Your generosity made my dream come true. Jazakallah khair!",
          name: "Ahmad Ali",
          initials: "AA",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "Being a single mother, saving for Hajj seemed impossible. Thanks to this platform, I fulfilled my lifelong wish.",
          name: "Fatima Sheikh",
          initials: "FS",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "As a student, I had no means for Umrah. The donors here gave me the chance to perform this sacred journey.",
          name: "Hassan Khan",
          initials: "HK",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "My elderly father's dream of Hajj became reality through your support. May Allah bless all the donors.",
          name: "Aisha Rahman",
          initials: "AR",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "Living paycheck to paycheck, Umrah felt like an impossible dream. Your donations made it possible. Alhamdulillah!",
          name: "Omar Malik",
          initials: "OM",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "After my husband's illness, we couldn't afford Hajj. This platform connected us with amazing donors who helped us.",
          name: "Mariam Qazi",
          initials: "MQ",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "As a new convert to Islam, performing Umrah was my biggest wish. Thank you to everyone who made it happen!",
          name: "Sarah Ahmed",
          initials: "SA",
          avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
        },
        {
          story: "Working multiple jobs to support my family left no savings for Hajj. Your kindness fulfilled my mother's last wish.",
          name: "Bilal Hassan",
          initials: "BH",
          avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150&h=150&fit=crop&crop=face"
        }
      ].map((testimonial, i) => (
        <div 
          key={i} 
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 relative overflow-hidden group"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-bl-full opacity-50"></div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-300 rounded-full opacity-20"></div>
          
          {/* Quote icon */}
          <div className="text-amber-400 mb-4 opacity-60">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
            </svg>
          </div>
          
          {/* Story text */}
          <p className="text-gray-700 mb-6 text-base leading-relaxed relative z-10">
            "{testimonial.story}"
          </p>
          
          {/* User profile */}
          <div className="flex items-center gap-4 relative z-10">
            <div className="relative">
              <img 
                src={testimonial.avatar} 
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-200 shadow-md"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div 
                className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center font-bold text-white text-sm shadow-md hidden"
              >
                {testimonial.initials}
              </div>
            </div>
            <div>
              <span className="font-semibold text-gray-900 text-base block">{testimonial.name}</span>
              <span className="text-amber-600 text-sm font-medium">Blessed Pilgrim</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    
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
              Be part of someone's sacred journey today.
            </h2>
            <p className="text-lg sm:text-xl mb-8 text-white opacity-90 max-w-2xl mx-auto">
              Your generosity can open the doors of Makkah & Madinah for someone in need.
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
            Every donation changes a life. Here are real stories from seekers and donors.
          </p>
          <p className="text-amber-600 italic mb-8 font-medium">
            "Together we make sacred journeys possible."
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
