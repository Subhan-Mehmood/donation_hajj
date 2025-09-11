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
  LogOut,
  User,
  TrendingUp,
  Calendar,
  DollarSign,
  Target,
  Clock,
  BadgeCheck,
  Bell,
  Package,
  Truck,
  RefreshCw
} from "lucide-react";
import { useNavigate,useLocation } from "react-router-dom";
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

 

// Header Component
const DashboardHeader = ({ onViewHistory, onLogout , donorData}) => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Give With Haji</h1>
                <p className="text-sm text-gray-500">Donor Dashboard</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {donorData && (
              <div className="flex items-center space-x-3 px-4 py-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">{donorData.name || donorData.fullName || 'Donor'}</p>
                  <p className="text-gray-500">{donorData.email}</p>
                </div>
              </div>
            )}
            
            <button
              onClick={onViewHistory}
              className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span className="font-medium">My Donations</span>
            </button>
            
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Stats Cards Component
const StatsCards = ({ applications }) => {
  const totalRequests = applications.length;
  const totalNeeded = applications.reduce((sum, app) => sum + app.requestedAmount, 0);
  const totalRaised = applications.reduce((sum, app) => sum + (app.collectedAmount || 0), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Active Requests</p>
            <p className="text-2xl font-bold text-gray-900">{totalRequests}</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Needed</p>
            <p className="text-2xl font-bold text-gray-900">${totalNeeded.toLocaleString()}</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Raised</p>
            <p className="text-2xl font-bold text-gray-900">${totalRaised.toLocaleString()}</p>
          </div>
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Tracking Updates Component
const TrackingUpdates = ({donorData}) => {
  console.log(donorData)
  const [trackingUpdates, setTrackingUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrackingUpdates = async () => {
    try {
      setLoading(true);
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const response = await axios.get(
        `${backendUrl}/tracking/status/${donorData._id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
          },
        }
      );
      setTrackingUpdates(response.data || []);
    } catch (error) {
      console.error("Error fetching tracking updates:", error);
      setTrackingUpdates([]);
      setLoading(false)
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  
      fetchTrackingUpdates();
    
  }, []);

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'ongoing':
        return <Truck className="w-5 h-5 text-blue-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      completed: 'bg-green-100 text-green-800',
      ongoing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      default: 'bg-gray-100 text-gray-800'
    };

    const style = statusStyles[status?.toLowerCase()] || statusStyles.default;

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${style}`}>
        {status || 'Unknown'}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tracking Updates</h2>
              <p className="text-sm text-gray-600">Stay updated on your donation impact</p>
            </div>
          </div>
          <button
            onClick={fetchTrackingUpdates}
            className="flex items-center space-x-2 px-3 py-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="text-sm font-medium">Refresh</span>
          </button>
        </div>
      </div>
      
      <div className="p-6">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading updates...</span>
          </div>
        ) : trackingUpdates.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No tracking updates yet</p>
            <p className="text-gray-400">Updates will appear here as your donations progress</p>
          </div>
        ) : (
          <div className="space-y-4">
            {trackingUpdates.map((update) => (
              <div
                key={update._id}
                className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">
                  {getStatusIcon(update.newStatus)}
                </div>
                
                <div className="flex-grow min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <h3 className="font-medium text-gray-900 mb-1">
                        {update.applicantName}
                      </h3>
                      <p className="text-gray-700 text-sm mb-2">
                        {update.updateMessage}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(update.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(update.createdAt).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {getStatusBadge(update.newStatus)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Header Section */}
      <div className="bg-blue-50 border-b border-blue-100 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <BadgeCheck className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Verified</span>
          </div>
          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
            {application.travelType}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{application.fullName}</h3>
        
        <div className="flex items-start space-x-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 mt-0.5 text-gray-400" />
          <span>{application.address}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Why this journey matters:</h4>
          <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 p-3 rounded-lg">
            "{application.hajjReason}"
          </p>
        </div>

        {/* Progress Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="font-medium text-gray-900">Progress</span>
            <span className="font-semibold text-gray-900">
              ${application.collectedAmount || 0} / ${application.requestedAmount}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-2 transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
            <span>{Math.round(progress)}% funded</span>
            <span>{application.donorCount || 0} donors</span>
          </div>
        </div>

        {/* Donation Section */}
        <div className="space-y-4">
          <div className="flex space-x-3">
            {!recurring ? (
              <input
                type="number"
                placeholder="Enter amount ($)"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                min="1"
              />
            ) : (
              <select
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white text-sm"
              >
                <option value="">Select monthly amount</option>
                <option value="10">$10/month</option>
                <option value="20">$20/month</option>
                <option value="30">$30/month</option>
              </select>
            )}
            
            <button
              onClick={handleCustomDonate}
              disabled={!donationAmount || parseFloat(donationAmount) <= 0}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium text-sm"
            >
              Donate
            </button>
          </div>

          <label className="flex items-center space-x-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={recurring}
              onChange={(e) => {
                setRecurring(e.target.checked);
                setDonationAmount("");
              }}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded"
            />
            <span>Make this a monthly donation</span>
          </label>

          <button
            onClick={handleQuickDonate}
            disabled={recurring}
            className="w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Heart className="w-4 h-4" />
            <span>Quick Donate $50</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Donation History Component
const DonationHistory = ({ onBack,donorData }) => {
  const [donations, setDonations] = useState([]);

  const getHistory = async () => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL
      const response = await axios.get(`${backendUrl}/api/donations/gethistory/${donorData._id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("donorToken")}`
        }
      })
      console.log(response.data.history)
      // Ensure we always set an array, even if API returns something else
      const donationsData = Array.isArray(response.data.history) ? response.data.history : [];
      setDonations(donationsData);
      console.log(donations)
    } catch (error) {
      console.log(error.message)
      // Set empty array on error to prevent reduce errors
      setDonations([]);
    }
  }

  useEffect(() => {
    getHistory()
  }, []);

  // Safely calculate totals with fallback to empty array
  const donationsArray = Array.isArray(donations) ? donations : [];
  const totalDonated = donationsArray.reduce((sum, donation) => sum + (donation.amount || 0), 0);
  const completedDonations = donationsArray.filter(d => d.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Donation History</h1>
              <p className="text-gray-600 mt-1">Track your generous contributions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Donated</p>
                <p className="text-xl font-bold text-gray-900">${totalDonated}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-xl font-bold text-gray-900">{completedDonations}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Lives Helped</p>
                <p className="text-xl font-bold text-gray-900">{donations.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Gift className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Impact Score</p>
                <p className="text-xl font-bold text-gray-900">Excellent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Donation List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Donations</h2>
          </div>
          
          <div className="p-6">
            {donations.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No donations yet</p>
                <p className="text-gray-400">Start making a difference today!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {donations.map((donation) => (
                  <div
                    key={donation._id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Heart className="w-5 h-5 text-blue-600" />
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {donation.applicantName}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(donation.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{donation.recurring === 'monthly' ? 'Monthly' : 'One-time'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">
                        ${donation.amount} {donation.currency?.toUpperCase()}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          donation.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {donation.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Donor Dashboard Component
const DonorDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [viewHistory, setViewHistory] = useState(false);
  const navigate = useNavigate();
   const location = useLocation();
  const donorData = location.state?.donor || JSON.parse(localStorage.getItem("donorData"));
   console.log(donorData)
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
          donorId: donorData._id,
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

  const handleLogout = () => {
    localStorage.removeItem("donorToken");
    localStorage.removeItem("donorData");
    navigate("/donor/login");
  };

  if (viewHistory) {
    return <DonationHistory    donorData={donorData}  onBack={() => setViewHistory(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        onViewHistory={() => setViewHistory(true)}
        onLogout={handleLogout}
        donorData={donorData}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Make Dreams Come True
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Help fellow believers complete their spiritual journey to the Holy Land. 
            Your generosity can transform lives and fulfill sacred dreams.
          </p>
        </div>

        <StatsCards applications={applications} />

        {/* Tracking Updates Section */}
        <TrackingUpdates  donorData={donorData} />

        {/* Applications Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Active Fundraising Requests</h2>
          <p className="text-gray-600">Choose a cause that speaks to your heart</p>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Requests</h3>
            <p className="text-gray-600">Check back soon for new fundraising opportunities.</p>
          </div>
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