// components/PilgrimageCard.jsx
import React from "react";
import { Link } from "react-router-dom";

const PilgrimageCard = () => {
  return (
    <section className="bg-blue-50 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden lg:flex lg:items-center">
          {/* Privacy / Security Text */}
          <div className="lg:w-1/2 bg-blue-900 text-white p-10 flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">🔒 We Care About Your Privacy</h3>
            <p className="text-lg leading-relaxed">
              Your personal and financial details are handled with the utmost care.  
              All information you provide will remain strictly confidential and  
              will only be used for application review purposes.  
            </p>
            <p className="mt-4 text-yellow-400 font-semibold">
              “Whoever relieves a believer’s hardship in this world, Allah will relieve his hardship on the Day of Resurrection.”  
              <span className="block text-sm text-blue-100 mt-1">(Sahih Muslim)</span>
            </p>
          </div>

          {/* Content */}
          <div className="lg:w-1/2 p-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Apply for Pilgrimage Support</h2>
            <p className="text-blue-800 mb-6">
              Let us help you fulfill your spiritual journey. Click below to fill the application form.
            </p>
            <Link
              to="/seeker-form"
              className="inline-block bg-yellow-500 text-blue-900 font-bold px-8 py-4 rounded-full hover:bg-yellow-400 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PilgrimageCard;
