import React, { useState, useEffect } from "react";
import {
  Heart,
  CheckCircle,
  MapPin,
  Eye,
  ArrowLeft,
  Users,
  Globe,
  Gift,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// API functions
const api = {
  getApprovedApplications: async () => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const response = await fetch(`${backendUrl}/application/approved`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
        },
      });
      return await response.json();
    } catch (error) {
      console.error("Error fetching applications:", error);
      return [];
    }
  },
};
  // globall variable
 const donorData = JSON.parse(localStorage.getItem('donorData'))
      console.log(donorData)
 
 

// Donation Card Component
const DonationCard = ({ application, onDonate }) => {
  const [donationAmount, setDonationAmount] = useState("");
  const [recurring, setRecurring] = useState(false);


  const handleCustomDonate = () => {
    if ((donationAmount && parseFloat(donationAmount) > 0) || recurring) {
      onDonate(application, donationAmount, recurring);
    }
  };

  const handleQuickDonate = () => {
    onDonate(application, "50", recurring);
  };

  const progress = application.collectedAmount
    ? (application.collectedAmount / application.requestedAmount) * 100
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
            ✓ Verified
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-blue-600 text-white p-2 rounded-full shadow-md">
          <CheckCircle className="h-4 w-4" />
        </div>
        <div className="pt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {application.fullName}
          </h3>
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
            {application.travelType}
          </p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start space-x-2 mb-4 text-sm text-gray-600">
          <MapPin className="h-4 w-4 mt-0.5 text-gray-400" />
          <div>
            <span className="font-medium text-gray-700">Location:</span>
            <p className="text-gray-600 mt-0.5">{application.address}</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-3 bg-gray-50 p-3 rounded-lg border-l-4 border-blue-300">
            "{application.hajjReason}"
          </p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-gray-600 font-medium">Fundraising Progress</span>
            <span className="font-semibold text-gray-800">
              ${application.collectedAmount || 0} of ${application.requestedAmount}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span className="font-medium">{Math.round(progress)}% completed</span>
            <span>{application.donorCount || 0} generous donors</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex space-x-2">
            {!recurring ? (
              <input
                type="number"
                placeholder="Enter amount ($)"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                min="1"
              />
            ) : (
              <select
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-white"
              >
                <option value="">Select monthly amount</option>
                <option value="10">$10/month</option>
                <option value="20">$20/month</option>
                <option value="30">$30/month</option>
              </select>
            )}
            <button
              type="button"
              onClick={handleCustomDonate}
              disabled={!donationAmount || parseFloat(donationAmount) <= 0}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
            >
              {recurring ? "Donate Monthly" : "Donate"}
            </button>
          </div>

          {/* Recurring checkbox */}
          <label className="flex items-center space-x-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={recurring}
              onChange={(e) => {
                setRecurring(e.target.checked);
                setDonationAmount(""); // reset amount when switching modes
              }}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <span>Make this a monthly donation</span>
          </label>

          <button
            onClick={handleQuickDonate}
            disabled={recurring}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Heart className="h-4 w-4" />
            <span>Quick Donate $50</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Donation History Component
const DonationHistory = ({ onBack }) => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        const res = await axios.get(`${backendUrl}/donation/my-donations`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
          },
        });
        setDonations(res.data);
      } catch (err) {
        console.error("Error fetching donations:", err);
      }
    };
    fetchDonations();
  }, []);

  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Dashboard</span>
      </button>

      <h2 className="text-2xl font-bold mb-4">My Donations</h2>

      {/* Impact section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <Users className="h-10 w-10 mx-auto text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold">Lives Impacted</h3>
          <p className="text-gray-600">Your donations change destinies</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <Globe className="h-10 w-10 mx-auto text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold">Global Reach</h3>
          <p className="text-gray-600">Supporting believers worldwide</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <Gift className="h-10 w-10 mx-auto text-blue-600 mb-3" />
          <h3 className="text-lg font-semibold">Blessings Multiplied</h3>
          <p className="text-gray-600">Every gift brings barakah</p>
        </div>
      </div>

      {donations.length === 0 ? (
        <p className="text-gray-600">No donations yet.</p>
      ) : (
        <div className="space-y-4">
          {donations.map((donation) => (
            <div
              key={donation._id}
              className="p-4 bg-white shadow rounded-lg border border-gray-100"
            >
              <p className="font-semibold text-gray-800">
                {donation.applicantName}
              </p>
              <p className="text-gray-600">
                ${donation.amount} –{" "}
                {donation.recurring === "monthly" ? "Monthly" : "One-time"}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(donation.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Main Donor Dashboard Component
const DonorDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [viewHistory, setViewHistory] = useState(false);
  const navigate = useNavigate();



  useEffect(() => {
    const fetchApplications = async () => {
      const data = await api.getApprovedApplications();
      setApplications(data);
    };
    fetchApplications();
  }, []);

  const handleDonate = async (application, amount, recurring) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL
      
      const res = await axios.post(
        `${backendUrl}/api/donations/create-checkout-session`,
        {
          applicationId: application._id,
          donorId:donorData._id,
          amount,
          recurring: recurring ? "monthly" : "one_time",
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
          },
        }
      );
      window.location.href = res.data.url;
    } catch (err) {
      console.error("Error creating checkout session:", err);
      alert("Failed to start donation process.");
    }
  };

  if (viewHistory) {
    return <DonationHistory onBack={() => setViewHistory(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero text restored */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Make a Difference Today
            <span className="block text-3xl text-blue-600 mt-2">
              ✨ Transform Lives Through Giving
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Help fellow believers complete their spiritual journey. Every donation
            brings someone closer to fulfilling their sacred dream of pilgrimage.
          </p>
        </div>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Heart className="h-8 w-8 text-blue-600 mr-3" />
            Donor Dashboard
          </h1>
          <button
            onClick={() => setViewHistory(true)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
          >
            <Eye className="h-5 w-5" />
            <span>View My Donations</span>
          </button>
        </div>

        {applications.length === 0 ? (
          <p className="text-gray-600 text-center mt-20 text-lg">
            No approved applications available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app) => (
              <DonationCard
                key={app._id}
                application={app}
                onDonate={handleDonate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;
