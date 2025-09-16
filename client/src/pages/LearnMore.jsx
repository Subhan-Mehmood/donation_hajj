import { Heart, Users, Shield, Globe, Target, BookOpen, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function LearnMore() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}

       <Header/>
              
      <header className="bg-white shadow-sm py-12 px-12 text-center">
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">
          Learn More About Give With Haji
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-lg">
          Give With Haji is more than a platform—it’s a movement rooted in compassion, trust, and community. 
          Our mission is simple yet powerful: to bridge the gap between generous donors and seekers who long 
          to complete their sacred journey of pilgrimage but are held back by financial hardships.
        </p>
      </header>

      {/* Mission Section */}
      <section className="px-12 py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Mission</h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Every year, countless individuals aspire to fulfill their spiritual duty of pilgrimage, 
          but rising costs and limited resources prevent them from achieving their dream. 
          Meanwhile, many donors wish to contribute but lack a transparent and trustworthy way to do so. <br /><br />
          <strong>Give With Haji</strong> was founded to solve this problem. 
          We create a safe, transparent, and faith-driven platform where seekers can share their story, 
          and donors can offer support, ensuring that no one’s journey of faith is left incomplete due to financial barriers.
        </p>
      </section>

      {/* How It Works */}
      <section className="px-12 py-20 bg-white">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-gray-50 p-8 rounded-xl shadow-md">
            <Users className="mx-auto text-indigo-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">For Seekers</h3>
            <p className="text-gray-600">
              Create a profile, share your personal story, and verify your details. 
              Our platform ensures authenticity so that donors can trust your journey. 
              Your dream becomes visible to a global community of supporters.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-xl shadow-md">
            <Heart className="mx-auto text-green-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-green-600 mb-2">For Donors</h3>
            <p className="text-gray-600">
              Browse genuine seeker profiles, donate securely, and witness the impact of your generosity. 
              From the moment you give, you’ll receive updates on how your contribution is transforming lives.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-xl shadow-md">
            <Shield className="mx-auto text-red-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-red-600 mb-2">Transparency & Security</h3>
            <p className="text-gray-600">
              Every seeker is verified, and every donation is tracked. 
              Donors receive real-time progress updates, ensuring complete trust and accountability. 
              Your faith and generosity are protected at every step.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-12 py-20 bg-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-8">
            <Target className="mx-auto text-indigo-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-indigo-600">Purpose-Driven</h3>
            <p className="text-gray-600">
              Our work is fueled by a higher purpose—connecting hearts with faith and enabling seekers 
              to fulfill one of life’s most sacred duties.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-8">
            <Handshake className="mx-auto text-green-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-green-600">Trust & Accountability</h3>
            <p className="text-gray-600">
              From transparent processes to verified seekers, we hold ourselves accountable to the trust 
              that both donors and seekers place in us.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-8">
            <BookOpen className="mx-auto text-red-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-red-600">Education & Awareness</h3>
            <p className="text-gray-600">
              We don’t just facilitate donations—we also raise awareness about the struggles seekers face 
              and the blessings of helping them on their path.
            </p>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="px-12 py-20 bg-white">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Community Impact</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 rounded-xl shadow-md p-8">
            <Globe className="text-indigo-600 w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Global Reach</h3>
            <p className="text-gray-600">
              With seekers and donors from across the globe, our community transcends borders. 
              Together, we prove that faith, generosity, and unity can overcome any distance.
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl shadow-md p-8">
            <Heart className="text-green-600 w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Thousands Impacted</h3>
            <p className="text-gray-600">
              Every contribution changes lives. Our platform has already helped countless seekers 
              embark on their spiritual journey, and with your support, we will reach thousands more.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-50 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Join Us in Making Journeys Possible
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          Whether you are a seeker striving to complete your pilgrimage or a donor looking 
          to uplift someone’s life, <strong>Give With Haji</strong> offers a transparent, secure, 
          and compassionate way to connect. <br />
          Together, we can ensure that financial hardship never stands in the way of spiritual fulfillment.
        </p>
        <div className="space-x-4">
          <Link
            to="/seeker/login"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-indigo-700"
          >
            I Am a Seeker
          </Link>
          <Link
            to="/donor/login"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-green-700"
          >
            I Am a Donor
          </Link>
        </div>
      </section>

    <Footer/>
    </div>
  );
}

