import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Clock, CheckCircle, History } from "lucide-react";

const DonorSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-yellow-50 via-white to-yellow-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            Empowering Our Donors
          </h2>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            As a valued donor, you get full visibility into your impact. Track
            donations, review approved cases, and trust that your contributions
            are handled with complete transparency and security.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <History className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Donation History
            </h3>
            <p className="text-sm text-blue-700">
              Access your past contributions anytime in your personal dashboard.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Approved Cases
            </h3>
            <p className="text-sm text-blue-700">
              See the real lives you’re helping by reviewing approved cases.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <Clock className="h-12 w-12 mx-auto text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Real-Time Tracking
            </h3>
            <p className="text-sm text-blue-700">
              Follow the progress of your donations and stay updated on impact.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <ShieldCheck className="h-12 w-12 mx-auto text-red-500 mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">
              Secure & Transparent
            </h3>
            <p className="text-sm text-blue-700">
              Your privacy and security are our top priority with end-to-end
              protection.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            to="/donor/dashboard"
            className="bg-yellow-500 text-blue-900 px-10 py-4 rounded-full font-bold text-lg shadow-md hover:bg-yellow-400 transition-colors"
          >
            Go to Donor Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DonorSection;
