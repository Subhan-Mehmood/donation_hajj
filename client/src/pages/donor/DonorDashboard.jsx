import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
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
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useLanguage } from "../../contexts/LanguageContext";

// API functions
const api = {
  getApprovedApplications: async (navigate) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const response = await fetch(`${backendUrl}/application/approved`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
        },
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          setTimeout(() => {
            navigate('/donor/login');
          }, 5000);
          throw new Error("Authorization Failed Please Login First");
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error("Error fetching applications:", error);
      return [];
    }
  },
};







const DashboardHeader = ({ onViewHistory, onLogout, donorData }) => {
  const { t, language } = useLanguage(); // get active language

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          {/* Logo Section */}
          <div className="flex items-center gap-2 sm:gap-3 rtl:flex-row-reverse">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0">
              <img src="/images/download.png" alt="" />
            </div>
            <Link
              to="/"
              className="text-base sm:text-lg font-bold text-gray-800 hover:text-amber-600 transition-colors whitespace-nowrap"
            >
              Give With Haji
            </Link>
          </div>

          {/* User Info and Actions */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Donor Info */}
            {donorData && (
              <div className="flex items-center gap-2 sm:gap-3 rtl:flex-row-reverse px-3 sm:px-4 py-2 bg-gray-50 rounded-lg w-full sm:w-auto">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                </div>
                <div className="text-xs sm:text-sm min-w-0 flex-1">
                  <p className="font-bold text-gray-900 truncate">
                    {donorData.name || donorData.fullName || "Donor"}
                  </p>
                  <p className="text-gray-500 truncate text-[10px] sm:text-xs">
                    {donorData.email}
                  </p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              {/* History Button */}
              <button
                onClick={onViewHistory}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors w-full sm:w-auto text-center"
              >
                <Eye className="w-4 h-4 " />
                {/* Show text only if not RTL */}
        
                  <span className="font-medium  text-sm">
                    {t("donorDashboard.myDonations")}
                  </span>
                
              </button>

              {/* Logout Button */}
              <button
                onClick={onLogout}
                className="flex items-center justify-center gap-2 rtl:flex-row-reverse px-3 sm:px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full sm:w-auto text-center"
              >
                <LogOut className="w-4 h-4 flex-shrink-0" />
                <span className="font-medium text-sm">
                  {t("donorDashboard.logout")}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};





// Stats Cards Component
const StatsCards = ({ applications }) => {
  const { t } = useLanguage();
  const totalRequests = applications.length;
  const totalNeeded = applications.reduce((sum, app) => sum + app.requestedAmount, 0);
  const totalRaised = applications.reduce((sum, app) => sum + (app.collectedAmount || 0), 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            
      <div className="bg-white rounded-xl shadow-sm border-[#C8A44D] border-2 p-4 sm:p-6">
       
        <div className="flex  items-center justify-between">
          <div>
            <p className="text-xs  sm:text-sm font-bold text-gray-600">{t('donorDashboard.activeRequests')}</p>
            <p className="text-xl sm:text-2xl  font-bold text-[#C8A44D]">{totalRequests}</p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white  rounded-xl shadow-sm border-[#C8A44D] border-2  p-4 sm:p-6">
        <div className="flex  items-center justify-between">
          <div>
            <p className="text-xs  sm:text-sm font-bold text-gray-600">{t('donorDashboard.totalNeeded')}</p>
            <p className="text-xl sm:text-2xl font-bold text-[#C8A44D]">${totalNeeded.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border-[#C8A44D] border-2 p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs sm:text-sm font-bold text-gray-600">{t('donorDashboard.totalRaised')}</p>
            <p className="text-xl sm:text-2xl font-bold text-[#C8A44D]">${totalRaised.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Tracking Updates Component
const TrackingUpdates = ({ donorData }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [trackingUpdates, setTrackingUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchTrackingUpdates = async () => {
    try {
      setLoading(true);
      setErrorMessage("");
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
      if (error.response?.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/donor/login');
        }, 5000);
      } else {
        setErrorMessage("Failed to fetch tracking updates");
      }
      setTrackingUpdates([]);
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
        return <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />;
      case 'ongoing':
        return <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />;
      default:
        return <Package className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />;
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
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold capitalize ${style}`}>
        {status || 'Unknown'}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 sm:mb-8">
      <div className="p-4 sm:p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">{t('donorDashboard.trackingUpdates')}</h2>
              <p className="text-xs sm:text-sm text-gray-600">{t('donorDashboard.stayUpdated')}</p>
            </div>
          </div>
          <button
            onClick={fetchTrackingUpdates}
            className="flex items-center space-x-2 px-3 py-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors w-full sm:w-auto justify-center sm:justify-start"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="text-sm font-bold">{t('donorDashboard.refresh')}</span>
          </button>
        </div>
      </div>
      
      <div className="p-4 sm:p-6">
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm">
            {errorMessage}
          </div>
        )}
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600 text-sm sm:text-base">{t('donorDashboard.loadingUpdates')}</span>
          </div>
        ) : trackingUpdates.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <Bell className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-base sm:text-lg">{t('donorDashboard.noUpdates')}</p>
            <p className="text-gray-400 text-sm sm:text-base">{t('donorDashboard.updatesDesc')}</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {trackingUpdates.map((update) => (
              <div
                key={update._id}
                className="flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-4 p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 sm:mt-1">
                  {getStatusIcon(update.newStatus)}
                </div>
                
                <div className="flex-grow min-w-0 w-full">
                  <div className="flex flex-col sm:flex-row items-start justify-between space-y-2 sm:space-y-0">
                    <div className="flex-grow w-full sm:w-auto">
                      <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                        {update.applicantName}
                      </h3>
                      <p className="text-gray-700 text-xs sm:text-sm mb-2 leading-relaxed">
                        {update.updateMessage}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs text-gray-500 space-y-1 sm:space-y-0">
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
                    <div className="flex-shrink-0 sm:ml-4">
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
  const { t } = useLanguage();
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

  // Check if the application is completed (fully funded)
  const isCompleted = (application.collectedAmount || 0) >= application.requestedAmount;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Header Section */}
      <div className={`border-b p-4 sm:p-6 ${isCompleted ? 'bg-green-50 border-green-100' : 'bg-blue-50 border-blue-100'}`}>
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className="flex items-center space-x-2">
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                <span className="text-xs sm:text-sm font-bold text-green-700">Completed</span>
              </>
            ) : (
              <>
                <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                <span className="text-xs sm:text-sm font-bold text-green-700">Verified</span>
              </>
            )}
          </div>
          <div className={`text-white px-2 sm:px-3 py-1 rounded-full text-xs font-bold ${isCompleted ? 'bg-green-600' : 'bg-blue-600'}`}>
            {application.travelType}
          </div>
        </div>
        
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{application.fullName}</h3>
        
        <div className="flex items-start space-x-2 text-xs sm:text-sm text-gray-600">
          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 text-gray-400 flex-shrink-0" />
          <span className="line-clamp-2">{application.address}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-6">
        <div className="mb-4 sm:mb-6">
          <h4 className="text-xs sm:text-sm font-bold text-gray-900 mb-2">{t('donorDashboard.whyMatters')}</h4>
          <p className="text-gray-700 text-xs sm:text-sm leading-relaxed bg-gray-50 p-3 rounded-lg line-clamp-3">
            "{application.hajjReason}"
          </p>
        </div>

        {/* Progress Section */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between text-xs sm:text-sm mb-2 sm:mb-3">
            <span className="font-bold text-gray-900">{t('donorDashboard.progress')}</span>
            <span className="font-semibold text-gray-900 text-xs sm:text-sm">
              ${application.collectedAmount || 0} / ${application.requestedAmount}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-2 transition-all duration-500 ${isCompleted ? 'bg-green-600' : 'bg-[#C8A44D]'}`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
            <span>{Math.round(progress)}% {t('donorDashboard.funded')}</span>
            <span>{application.donorCount || 0} {t('donorDashboard.donors')}</span>
          </div>
        </div>

        {/* Donation Section */}
        {isCompleted ? (
          <div className="text-center py-4 sm:py-6">
            <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600 mx-auto mb-3" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{t('donorDashboard.goalAchieved')}</h3>
            <p className="text-xs sm:text-sm text-gray-600">{t('donorDashboard.fullyFunded')}</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              {!recurring ? (
                <input
                  type="number"
                  placeholder={t('donorDashboard.enterAmount')}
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
                  <option value="">{t('donorDashboard.selectMonthly')}</option>
                  <option value="10">$10/month</option>
                  <option value="20">$20/month</option>
                  <option value="30">$30/month</option>
                </select>
              )}
              
              <button
                onClick={handleCustomDonate}
                disabled={!donationAmount || parseFloat(donationAmount) <= 0}
                className="bg-[#C8A44D] text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-bold text-sm w-full sm:w-auto"
              >
                {t('donorDashboard.donate')}
              </button>
            </div>

            <label className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
              <input
                type="checkbox"
                checked={recurring}
                onChange={(e) => {
                  setRecurring(e.target.checked);
                  setDonationAmount("");
                }}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded"
              />
              <span>{t('donorDashboard.makeMonthly')}</span>
            </label>

            <button
              onClick={handleQuickDonate}
              disabled={recurring}
              className="w-full bg-[#C8A44D] text-white py-2 sm:py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <Heart className="w-4 h-4" />
              <span>{t('donorDashboard.quickDonate')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Donation History Component
const DonationHistory = ({ onBack, donorData }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const getHistory = async () => {
    try {
      setErrorMessage("");
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const response = await axios.get(`${backendUrl}/api/donations/gethistory/${donorData._id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("donorToken")}`
        }
      });
      const donationsData = Array.isArray(response.data.history) ? response.data.history : [];
      setDonations(donationsData);
    } catch (error) {
      console.log(error.message);
      if (error.response?.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/donor/login');
        }, 5000);
      } else {
        setErrorMessage("Failed to fetch donation history");
      }
      setDonations([]);
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

  const donationsArray = Array.isArray(donations) ? donations : [];
  const totalDonated = donationsArray.reduce((sum, donation) => sum + (donation.amount || 0), 0);
  const completedDonations = donationsArray.filter(d => d.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-bold text-sm sm:text-base">{t('donorDashboard.backToDashboard')}</span>
          </button>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('donorDashboard.donationHistory')}</h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">{t('donorDashboard.trackContributions')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg">
            {errorMessage}
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-600">{t('donorDashboard.totalDonated')}</p>
                <p className="text-lg sm:text-xl font-bold text-gray-900">${totalDonated}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-600">{t('donorDashboard.completed')}</p>
                <p className="text-lg sm:text-xl font-bold text-gray-900">{completedDonations}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-600">{t('donorDashboard.livesHelped')}</p>
                <p className="text-lg sm:text-xl font-bold text-gray-900">{donations.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Gift className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-600">{t('donorDashboard.impactScore')}</p>
                <p className="text-lg sm:text-xl font-bold text-gray-900">{t('donorDashboard.excellent')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Donation List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">{t('donorDashboard.recentDonations')}</h2>
          </div>
          
          <div className="p-4 sm:p-6">
            {donations.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-base sm:text-lg">{t('donorDashboard.noDonations')}</p>
                <p className="text-gray-400 text-sm sm:text-base">{t('donorDashboard.startMakingDifference')}</p>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {donations.map((donation) => (
                  <div
                    key={donation._id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors space-y-3 sm:space-y-0"
                  >
                    <div className="flex items-center space-x-3 sm:space-x-4 w-full sm:w-auto">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                      </div>
                      
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                          {donation.applicantName}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm text-gray-500 space-y-1 sm:space-y-0">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(donation.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{donation.recurring === 'monthly' ? t('donorDashboard.monthly') : t('donorDashboard.oneTime')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right w-full sm:w-auto flex justify-between sm:block">
                      <div className="text-lg font-semibold text-gray-900">
                        ${donation.amount} {donation.currency?.toUpperCase()}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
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
  const { t } = useLanguage();
  const [applications, setApplications] = useState([]);
  const [viewHistory, setViewHistory] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const donorData = location.state?.donor || JSON.parse(localStorage.getItem("donorData"));

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setErrorMessage("");
        const data = await api.getApprovedApplications(navigate);
        setApplications(data);
      } catch (error) {
        setErrorMessage("Failed to fetch applications");
        console.error("Error fetching applications:", error);
      }
    };
    fetchApplications();
  }, [navigate]);

  const handleDonate = async (application, amount, recurring) => {
    try {
      setErrorMessage("");
      const backendUrl = import.meta.env.VITE_BACKEND_URL;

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
      if (err.response?.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/donor/login');
        }, 5000);
      } else {
        setErrorMessage("Failed to start donation process.");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("donorToken");
    localStorage.removeItem("donorData");
    navigate("/donor/login");
  };

  if (viewHistory) {
    return <DonationHistory donorData={donorData} onBack={() => setViewHistory(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        onViewHistory={() => setViewHistory(true)}
        onLogout={handleLogout}
        donorData={donorData}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg">
            {errorMessage}
          </div>
        )}

        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
           {t('donorDashboard.welcomeTitle')}
          </h1>
           <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-4">
           {t('donorDashboard.welcomeDesc')}
          </p>
        </div>

        <StatsCards applications={applications} />

        {/* Tracking Updates Section */}
        <TrackingUpdates donorData={donorData} />

        {/* Applications Section */}
        <div className="mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{t('donorDashboard.activeFundraising')}</h2>
          <p className="text-sm sm:text-base text-gray-600">{t('donorDashboard.chooseCause')}</p>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-12 text-center">
            <Heart className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{t('donorDashboard.noActiveRequests')}</h3>
            <p className="text-sm sm:text-base text-gray-600">{t('donorDashboard.checkBackSoon')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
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