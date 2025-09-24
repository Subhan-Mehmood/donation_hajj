import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowRight, Users, Heart, CheckCircle, Star, Globe, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-orange-100 min-h-screen flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-gray-900">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Give the Gift of{" "}
                <span className="text-amber-800 block">Hajj & Umrah</span>
              </h1>
              
              <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-lg">
                Your donation helps seekers fulfill their sacred journey with dignity and ease.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/donor/login"
                  className="bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-700 transition-all duration-300 flex items-center justify-center group shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Donate Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/seeker/login"
                  className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all duration-300"
                >
                  Seeking Help
                </Link>
              </div>
            </div>

            {/* Hero Image - Kaaba */}
            <div className="relative">
              <div className="w-full h-96 bg-gray-200 rounded-3xl shadow-2xl overflow-hidden">
                {/* Placeholder for Kaaba image - you'll add manually */}
                <div className="w-full h-full bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
                  <span className="text-gray-600 text-lg">Kaaba Image Placeholder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Mission: Making Sacred Journeys Possible
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Every Muslim dreams of performing Hajj or Umrah, but not everyone has the financial means to make this sacred journey. We connect generous donors with seekers, making this dream a reality.
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-md">
                <p className="italic text-amber-800 text-lg">
                  "With your support, we turn sacred aspirations into blessed journeys."
                </p>
              </div>
            </div>
            
            {/* Mission Image */}
            <div className="relative">
              <div className="w-full h-80 bg-gray-200 rounded-2xl shadow-xl overflow-hidden">
                {/* Placeholder for mission image - you'll add manually */}
                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                  <span className="text-gray-600 text-lg">Mission Image Placeholder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-amber-100 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-amber-600 mb-2">3,200+</div>
              <div className="text-gray-700 font-medium">Seekers Supported</div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-amber-600 mb-2">$1.2M+</div>
              <div className="text-gray-700 font-medium">Donations Received</div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-amber-600 mb-2">18+</div>
              <div className="text-gray-700 font-medium">Countries Reached</div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-amber-600 mb-2">100%</div>
              <div className="text-gray-700 font-medium">Verified Distribution</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our process is transparent, simple, and fair for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-amber-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Donor Chooses to Donate</h3>
              <p className="text-gray-600 italic">
                Loving and generous hearts decide the amount they want to give.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-amber-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Seeker Applies with Details</h3>
              <p className="text-gray-600 italic">
                Applicants submit their information and share their story.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-amber-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Funds Are Allocated Fairly</h3>
              <p className="text-gray-600 italic">
                Our system ensures donations are distributed with justice.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-amber-600">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Seeker Performs Hajj/Umrah</h3>
              <p className="text-gray-600 italic">
                With your help, seekers fulfill their sacred journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stories of Hope Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Stories of Hope</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every donation changes a life. Here are real stories from seekers and donors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Story Card 1 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            {/* Story Card 2 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            {/* Story Card 3 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            {/* Story Card 4 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            {/* Additional Story Cards */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <div className="text-4xl mb-4">💬</div>
                <p className="text-gray-700 text-sm italic mb-4">
                  "With your support, I was able to fulfill my lifelong dream of Umrah. May Allah reward you."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-amber-600 font-bold text-sm">HK</span>
                </div>
                <span className="text-gray-900 font-medium">Hamza Khan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-200 to-orange-200">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Be part of someone's sacred journey today.
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Your generosity can turn the dream of Hajj & Umrah into a blessed reality.
          </p>
          
          <Link
            to="/donor/register"
            className="bg-amber-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-700 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            DONATE NOW
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Be Part of the Family
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Every donation changes a life. Here are real stories from seekers and donors.
          </p>
          <p className="text-lg text-amber-600 italic mb-8">
            "Together we make sacred journeys possible."
          </p>
          
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            <button className="bg-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}