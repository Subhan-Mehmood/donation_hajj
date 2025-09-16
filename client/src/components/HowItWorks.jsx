
import { Users, CheckCircle, Heart, BookOpen } from "lucide-react";
import {Link} from 'react-router-dom'

export const HowItWorks = () => {
  return (
    <section className="bg-white py-16 px-6 font-semibold">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          How Our Platform Works
        </h2>
        <p className="text-lg text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
          Our process is simple, transparent, and rooted in trust. From the
          moment a seeker applies, to the time a donor contributes, every step
          is guided by faith and accountability.
        </p>

        {/* Quran Verse with Image */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-10 flex flex-col items-center">
          <img
            src="/images/quran.jpeg"
            alt="Quran"
            className="w-32 h-44 object-contain mb-4"
          />
          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md max-w-2xl">
            <p className="italic text-gray-800 text-lg">
              “And whatever good you put forward for yourselves – you will find
              it with Allah...” <br /> 
              <span className="text-sm">(Surah Al-Baqarah 2:110)</span>
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8 text-left">
          <div className="bg-gray-50 shadow rounded-xl p-6">
            <Users className="w-8 h-8 text-emerald-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Step 1: Application</h3>
            <p className="text-gray-700">
              A seeker fills out the application, sharing their dream and
              circumstances with sincerity.
            </p>
          </div>
          <div className="bg-gray-50 shadow rounded-xl p-6">
            <CheckCircle className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Step 2: Review</h3>
            <p className="text-gray-700">
              Our admin team carefully reviews the request, verifying details
              with compassion and fairness.
            </p>
          </div>
          <div className="bg-gray-50 shadow rounded-xl p-6">
            <Heart className="w-8 h-8 text-red-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Step 3: Support</h3>
            <p className="text-gray-700">
              Donors step forward to fund the journey, knowing their reward is
              with Allah alone.
            </p>
          </div>
          <div className="bg-gray-50 shadow rounded-xl p-6">
            <BookOpen className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Step 4: Fulfillment</h3>
            <p className="text-gray-700">
              The pilgrim embarks on Hajj or Umrah, carrying the duas of an
              entire community with them.
            </p>
          </div>
        </div>

        {/* Hadith with Image */}
        <div className="bg-white shadow-md rounded-xl p-6 mt-12 flex flex-col items-center">
          <img
            src="/images/hadith.jpeg"
            alt="Hadith Book"
            className="w-32 h-40 object-contain mb-4"
          />
          <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-md max-w-2xl">
            <p className="italic text-gray-800 text-lg">
              The Prophet ﷺ said: <br />
              <span className="font-semibold">
                “When a person dies, his deeds end except three: ongoing charity,
                beneficial knowledge, or a righteous child who prays for him.”
              </span>{" "}
              <br />
              <span className="text-sm">(Sahih Muslim)</span>
            </p>
          </div>
        </div>

        <p className="text-lg text-gray-700 mt-8 max-w-4xl mx-auto leading-relaxed">
          By supporting this noble cause, you’re not only helping someone
          fulfill their spiritual duty but also investing in your own
          hereafter. Every donation, small or large, becomes part of an ongoing
          charity that lives beyond us.
        </p>

        <Link
          to="/learn-more"
          className="inline-block mt-8 bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Learn More About Our Process
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks