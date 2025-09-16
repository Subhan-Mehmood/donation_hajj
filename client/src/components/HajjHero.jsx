// components/HajjHero.jsx
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Heart } from "lucide-react";

const HajjHero = () => {
  return (
    <section className="relative bg-blue-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-blue-900 leading-tight mb-6">
              Make Sacred{" "}
              <span className="text-yellow-500 block">Journeys Possible</span>
            </h1>
            <p className="text-xl text-blue-800 mb-6 leading-relaxed">
              <q className="italic">
                "The example of those who spend their wealth in the way of Allah
                is like a seed [of grain] that sprouts seven ears; in every ear
                a hundred grains." (Quran 2:261)
              </q>
            </p>
            <p className="text-lg text-blue-900 mb-8">
              <strong>Hadith:</strong> "The most beloved people to Allah on the
              Day of Judgment and the closest to Him will be the most generous
              in spending." (Sahih al-Bukhari)
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/donor/login"
                className="bg-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors flex items-center justify-center group"
              >
                Donate Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/learn-more"
                className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-900 hover:text-white transition-colors"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="bg-white shadow-md rounded-xl p-6 text-center">
                <Users className="h-10 w-10 mx-auto mb-3 text-yellow-500" />
                <div className="font-bold text-2xl mb-1">Worldwide</div>
                <div className="text-sm text-blue-800">
                  Trusted by Donors Globally
                </div>
              </div>
              <div className="bg-white shadow-md rounded-xl p-6 text-center">
                <Heart className="h-10 w-10 mx-auto mb-3 text-red-500" />
                <div className="font-bold text-2xl mb-1">100%</div>
                <div className="text-sm text-blue-800">
                  Transparency & Accountability
                </div>
              </div>
              <div className="bg-white shadow-md rounded-xl p-6 text-center">
                <div className="font-bold text-2xl mb-1 text-yellow-500">
                  Since Launch
                </div>
                <div className="text-sm mt-4 text-blue-800">
                  Dedicated to Pilgrimage Support
                </div>
              </div>
            </div>
          </div>

          {/* Illustration / Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/images/download.jpeg"
              alt="Hajj pilgrimage"
              className="rounded-3xl shadow-xl object-cover  w-[60%] h-80 max-w-md lg:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HajjHero;
