import { Heart, Users, Shield, Globe, Target, BookOpen, Handshake, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function LearnMore() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
      <Header/>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-8">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            About Give With Haji
          </h1>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Give With Haji is more than a platform—it's a movement rooted in compassion, trust, and community. 
            Our mission is simple yet powerful: to bridge the gap between generous donors and seekers who long 
            to complete their sacred journey of pilgrimage but are held back by financial hardships.
          </p>
        </div>
      </section>

      <div className="flex-grow">
        {/* Mission Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 border">
              <p className="text-lg text-gray-700 max-w-5xl mx-auto leading-relaxed text-center">
                Every year, countless individuals aspire to fulfill their spiritual duty of pilgrimage, 
                but rising costs and limited resources prevent them from achieving their dream. 
                Meanwhile, many donors wish to contribute but lack a transparent and trustworthy way to do so.
              </p>
              <p className="text-lg text-gray-700 max-w-5xl mx-auto leading-relaxed text-center mt-6">
                <strong className="text-blue-700">Give With Haji</strong> was founded to solve this problem. 
                We create a safe, transparent, and faith-driven platform where seekers can share their story, 
                and donors can offer support, ensuring that no one's journey of faith is left incomplete due to financial barriers.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">How It Works</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our platform connects three key groups in a transparent and secure ecosystem
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-yellow-700 mb-4">For Seekers</h3>
                <p className="text-gray-600 leading-relaxed">
                  Create a profile, share your personal story, and verify your details. 
                  Our platform ensures authenticity so that donors can trust your journey. 
                  Your dream becomes visible to a global community of supporters.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-700 mb-4">For Donors</h3>
                <p className="text-gray-600 leading-relaxed">
                  Browse genuine seeker profiles, donate securely, and witness the impact of your generosity. 
                  From the moment you give, you'll receive updates on how your contribution is transforming lives.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 text-center border">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-700 mb-4">Transparency & Security</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every seeker is verified, and every donation is tracked. 
                  Donors receive real-time progress updates, ensuring complete trust and accountability. 
                  Your faith and generosity are protected at every step.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These principles guide everything we do and every decision we make
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-lg p-8 border border-blue-100">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-blue-700">Purpose-Driven</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our work is fueled by a higher purpose—connecting hearts with faith and enabling seekers 
                  to fulfill one of life's most sacred duties.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-lg p-8 border border-green-100">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Handshake className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-green-700">Trust & Accountability</h3>
                <p className="text-gray-700 leading-relaxed">
                  From transparent processes to verified seekers, we hold ourselves accountable to the trust 
                  that both donors and seekers place in us.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl shadow-lg p-8 border border-purple-100">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-purple-700">Education & Awareness</h3>
                <p className="text-gray-700 leading-relaxed">
                  We don't just facilitate donations—we also raise awareness about the struggles seekers face 
                  and the blessings of helping them on their path.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Impact */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Community Impact</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl shadow-lg p-8 border hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Global Reach</h3>
                <p className="text-gray-600 leading-relaxed">
                  With seekers and donors from across the globe, our community transcends borders. 
                  Together, we prove that faith, generosity, and unity can overcome any distance.
                </p>
              </div>
              
              <div className="bg-white rounded-3xl shadow-lg p-8 border hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Lives Transformed</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every contribution changes lives. Our platform has already helped countless seekers 
                  embark on their spiritual journey, and with your support, we will reach thousands more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-6">
              Join Us in Making Journeys Possible
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Whether you are a seeker striving to complete your pilgrimage or a donor looking 
              to uplift someone's life, <strong>Give With Haji</strong> offers a transparent, secure, 
              and compassionate way to connect.
            </p>
            <p className="text-lg text-blue-100 mb-10">
              Together, we can ensure that financial hardship never stands in the way of spiritual fulfillment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/seeker/login"
                className="bg-yellow-500 text-blue-900 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-400 transition-all duration-300 inline-flex items-center justify-center"
              >
                <Users className="mr-2 h-5 w-5" />
                I Am a Seeker
              </Link>
              <Link
                to="/donor/login"
                className="bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center"
              >
                <Heart className="mr-2 h-5 w-5" />
                I Am a Donor
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer/>
    </div>
  );
}