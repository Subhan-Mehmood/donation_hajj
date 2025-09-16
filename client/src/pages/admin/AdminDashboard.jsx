import React, { useState, useEffect } from "react";
import {
  Heart,
  CheckCircle,
  XCircle,
  MapPin,
  Calendar,
  Eye,
  FileText,
  User,
  Zap,
  Image as ImageIcon,
  Video as VideoIcon,
  Bell,
  Settings,
  LogOut,
  Users,
  CreditCard,
  FileImage,
  Activity,
  Clock,
  Award,
  TrendingUp,
  Shield,
  Star,
  Globe,
  Target,
  Sparkles,
  Crown,
  Gift,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// ------------------ Stats Card Component ------------------
const StatsCard = ({ title, value, icon: Icon, bgColor, textColor, description, trend }) => (
  <div className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group overflow-hidden relative">
    <div className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className="relative">
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <p className="text-xs lg:text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-xl lg:text-3xl font-bold text-gray-900 mb-1">{value}</p>
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
        <div className={`p-3 lg:p-4 rounded-xl lg:rounded-2xl ${bgColor} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`h-5 w-5 lg:h-6 lg:w-6 ${textColor}`} />
        </div>
      </div>
      {trend && (
        <div className="flex items-center space-x-1">
          <TrendingUp className="h-3 w-3 text-green-500" />
          <span className="text-xs font-medium text-green-600">{trend}</span>
        </div>
      )}
    </div>
  </div>
);

// ------------------ Application Card ------------------
const AdminApplicationCard = ({
  application,
  onApprove,
  onReject,
  isProcessing,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const handleViewDocument = async (applicationId) => {
    try {
      const response = await axios.get(
        `${VITE_BACKEND_URL}/application/file/${applicationId}`,
        {
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Error viewing document:", error);
      if (error.status === 401) {
        alert("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      } else {
        alert("Failed to load document. Please try again.");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-50 text-green-700 border-green-200";
      case "rejected":
        return "bg-red-50 text-red-700 border-red-200";
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-white rounded-xl lg:rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 overflow-hidden group">
      {/* Header */}
      <div className="bg-blue-50 p-4 lg:p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="h-12 w-12 lg:h-16 lg:w-16 bg-blue-500 rounded-xl lg:rounded-2xl flex items-center justify-center text-white shadow-lg">
                <User className="h-6 w-6 lg:h-8 lg:w-8" />
              </div>
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white flex items-center justify-center">
                <Shield className="h-2 w-2 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-gray-900">
                {application.fullName}
              </h3>
              <p className="text-sm text-gray-600 font-medium">Hajj Applicant</p>
              <p className="text-xs text-gray-500">{application.email}</p>
            </div>
          </div>
          
          <div className="text-right">
            <span className={`inline-flex items-center space-x-2 px-3 lg:px-4 py-2 rounded-lg lg:rounded-xl text-xs lg:text-sm font-semibold border ${getStatusColor(application.status)}`}>
              {getStatusIcon(application.status)}
              <span>
                {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
              </span>
            </span>
            <p className="text-xs text-gray-500 mt-2">
              Applied {formatDate(application.submittedAt)}
            </p>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="bg-white rounded-lg p-3 lg:p-4 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <div className="text-center">
              <div className="text-lg lg:text-xl font-bold text-gray-900">{application.familySize}</div>
              <div className="text-xs text-gray-600">Family Members</div>
            </div>
            <div className="text-center">
              <div className="text-lg lg:text-xl font-bold text-green-600">${application.requestedAmount}</div>
              <div className="text-xs text-gray-600">Requested</div>
            </div>
            <div className="text-center">
              <div className="text-lg lg:text-xl font-bold text-blue-600">{application.travelType}</div>
              <div className="text-xs text-gray-600">Travel Type</div>
            </div>
            <div className="text-center">
              <div className="text-lg lg:text-xl font-bold text-indigo-600">{application.incomeBracket}</div>
              <div className="text-xs text-gray-600">Income Level</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 lg:p-8">
        {/* Application Details */}
        <div className="space-y-4 lg:space-y-6 mb-6">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <MapPin className="h-4 w-4 text-blue-500" />
              <h4 className="font-semibold text-gray-900 text-sm lg:text-base">
                Address & Location
              </h4>
            </div>
            <p className="text-xs lg:text-sm text-gray-700 bg-gray-50 p-3 lg:p-4 rounded-lg lg:rounded-xl leading-relaxed border-l-4 border-blue-200">
              {application.address}
            </p>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Heart className="h-4 w-4 text-red-500" />
              <h4 className="font-semibold text-gray-900 text-sm lg:text-base">
                Sacred Journey Purpose
              </h4>
            </div>
            <p className="text-xs lg:text-sm text-gray-700 bg-red-50 p-3 lg:p-4 rounded-lg lg:rounded-xl leading-relaxed border-l-4 border-red-200">
              "{application.hajjReason}"
            </p>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-3">
              <User className="h-4 w-4 text-green-500" />
              <h4 className="font-semibold text-gray-900 text-sm lg:text-base">
                Contact Information
              </h4>
            </div>
            <div className="bg-green-50 p-3 lg:p-4 rounded-lg lg:rounded-xl border-l-4 border-green-200">
              <p className="text-xs lg:text-sm text-gray-700 mb-1">
                <span className="font-medium">Phone:</span> {application.phone}
              </p>
              <p className="text-xs lg:text-sm text-gray-700">
                <span className="font-medium">Email:</span> {application.email}
              </p>
            </div>
          </div>
        </div>

        {showDetails && (
          <div className="bg-blue-50 rounded-xl lg:rounded-2xl p-4 lg:p-6 mb-6 border border-blue-100">
            <div className="flex items-center space-x-2 mb-4">
              <Award className="h-5 w-5 text-blue-600" />
              <h4 className="font-bold text-gray-900 text-lg">
                Additional Information
              </h4>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h5 className="font-semibold text-gray-800 text-sm mb-3 flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span>Reference Details</span>
                </h5>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Name:</span>
                    <span className="text-xs font-medium text-gray-800">{application.referenceName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Phone:</span>
                    <span className="text-xs font-medium text-gray-800">{application.referencePhone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Relation:</span>
                    <span className="text-xs font-medium text-gray-800">{application.referenceRelation}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h5 className="font-semibold text-gray-800 text-sm mb-3 flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-green-600" />
                  <span>Identity Verification</span>
                </h5>
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-gray-600">ID/Passport Document</span>
                  </div>
                  {application.idFile && (
                    <button
                      onClick={() => handleViewDocument(application._id)}
                      className="text-blue-600 hover:text-blue-700 text-xs font-medium px-3 py-1 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      type="button"
                    >
                      View
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-6 border-t border-gray-100 space-y-3 sm:space-y-0">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center sm:justify-start space-x-2 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 group"
          >
            <Eye className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>{showDetails ? "Hide Details" : "View Full Details"}</span>
          </button>

          {application.status === "pending" && (
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={() => onReject(application._id)}
                disabled={isProcessing}
                className="bg-red-50 text-red-700 px-4 lg:px-6 py-2.5 lg:py-3 rounded-lg lg:rounded-xl hover:bg-red-100 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 font-medium text-sm lg:text-base border border-red-200 hover:border-red-300"
              >
                <XCircle className="h-4 w-4" />
                <span>{isProcessing ? "Processing..." : "Reject Application"}</span>
              </button>
              <button
                onClick={() => onApprove(application._id)}
                disabled={isProcessing}
                className="bg-green-50 text-green-700 px-4 lg:px-6 py-2.5 lg:py-3 rounded-lg lg:rounded-xl hover:bg-green-100 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 font-medium text-sm lg:text-base border border-green-200 hover:border-green-300"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{isProcessing ? "Processing..." : "Approve Application"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ------------------ Donation Status Manager ------------------
const DonationStatusManager = ({ donations, onUpdateStatus, setErrorMessage }) => {
  const [selectedDonation, setSelectedDonation] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [updateMessage, setUpdateMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const adminData = JSON.parse(localStorage.getItem("adminData"));
  const navigate = useNavigate();

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (selectedDonation && newStatus && updateMessage) {
      try {
        const donation = donations.find((d) => d._id === selectedDonation);

        await axios.post(
          `${VITE_BACKEND_URL}/tracking/updatestatus`,
          {
            donationId: donation._id,
            donorId: donation.donorId,
            adminId: adminData._id,
            applicantName: donation.applicantName,
            newStatus,
            updateMessage,
          },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          }
        );
        setSuccessMessage("Status updated successfully!");
        setSelectedDonation("");
        setNewStatus("");
        setUpdateMessage("");
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (error) {
        console.error("Error updating tracking:", error);
        if (error.status === 401) {
          setErrorMessage("Authorization Failed Please Login First");
          setTimeout(() => {
            navigate('/admin/login');
          }, 5000);
        }
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-50 text-green-700 border-green-200";
      case "ongoing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg border border-blue-100 p-4 lg:p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-6">
            <div className="p-3 lg:p-4 bg-blue-500 rounded-xl lg:rounded-2xl w-fit text-white shadow-lg">
              <Activity className="h-5 w-5 lg:h-6 lg:w-6" />
            </div>
            <div>
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900">
                Donation Progress Tracker
              </h3>
              <p className="text-gray-600 text-sm lg:text-base">Keep donors informed about their impact and journey progress</p>
            </div>
          </div>

          {successMessage && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800">
              <div className="flex items-center space-x-2">
                <div className="p-1 bg-green-200 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-700" />
                </div>
                <span className="font-medium text-sm lg:text-base">{successMessage}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleStatusUpdate} className="space-y-4 lg:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center space-x-2">
                  <Target className="h-4 w-4 text-blue-600" />
                  <span>Select Donation</span>
                </label>
                <select
                  value={selectedDonation}
                  onChange={(e) => setSelectedDonation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm lg:text-base shadow-sm hover:shadow-md transition-shadow"
                >
                  <option value="">Choose donation...</option>
                  {donations.map((donation) => (
                    <option key={donation._id} value={donation._id}>
                      {donation.applicantName} from {donation.donorName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-600" />
                  <span>Update Status</span>
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm lg:text-base shadow-sm hover:shadow-md transition-shadow"
                >
                  <option value="">Select status...</option>
                  <option value="pending">🕐 Pending</option>
                  <option value="ongoing">🚀 Ongoing</option>
                  <option value="completed">✅ Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-green-600" />
                  <span>Progress Message</span>
                </label>
                <input
                  type="text"
                  value={updateMessage}
                  onChange={(e) => setUpdateMessage(e.target.value)}
                  placeholder="e.g., Visa processing completed successfully ✈️"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm lg:text-base shadow-sm hover:shadow-md transition-shadow"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold text-sm lg:text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Zap className="h-5 w-5" />
              <span>Send Progress Update</span>
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-xl lg:rounded-2xl shadow-sm border border-gray-100 p-4 lg:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Crown className="h-6 w-6 text-yellow-500" />
          <h4 className="text-lg lg:text-xl font-bold text-gray-900">
            Active Donations Dashboard
          </h4>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {donations.map((donation) => (
            <div key={donation._id} className="bg-blue-50 p-4 lg:p-6 rounded-xl lg:rounded-2xl hover:bg-blue-100 transition-all duration-300 border border-blue-100 hover:border-blue-200 group">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-10 w-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                  <Gift className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h5 className="font-bold text-gray-900 text-sm truncate">
                    {donation.applicantName}
                  </h5>
                  <p className="text-xs text-gray-600 truncate flex items-center space-x-1">
                    <span>💖 by</span>
                    <span className="font-medium">{donation.donorName}</span>
                  </p>
                </div>
              </div>
              
              <div className="mb-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold border ${getStatusColor(donation.status || "pending")}`}>
                  {(donation.status || "pending").charAt(0).toUpperCase() + (donation.status || "pending").slice(1)}
                </span>
              </div>
              
              <div className="text-xs text-gray-500 bg-white p-2 rounded-lg">
                💰 Making dreams come true, one donation at a time
              </div>
            </div>
          ))}
        </div>
        
        {donations.length === 0 && (
          <div className="text-center py-12">
            <div className="h-20 w-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CreditCard className="h-10 w-10 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Active Donations</h3>
            <p className="text-gray-500 text-sm lg:text-base">Donations will appear here once people start contributing</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ------------------ Story Moderation ------------------
const StoryModeration = ({ setSelectedImage, setSuccessMessage, setErrorMessage }) => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  
  const fetchStories = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${VITE_BACKEND_URL}/stories/pending`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      setStories(res.data || []);
    } catch (err) {
      console.error("Error fetching stories", err);
      if (err.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id, status) => {
    try {
      setProcessing(true);
      await axios.put(
        `${VITE_BACKEND_URL}/stories/update/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
     if(status === 'approved'){
        setSuccessMessage(`Story approved and published! ✨`);
     }
     if(status === 'rejected'){
      setErrorMessage(`Story rejected and removed from review 🚫`)
     }
      setTimeout(() => {
        setSuccessMessage("");
        setErrorMessage("");
      }, 3000);
      fetchStories();
    } catch (err) {
      console.error("Error updating story", err);
      if (err.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      } else {
        setErrorMessage("Error updating story");
      }
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-3 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500 text-sm lg:text-base font-medium">Loading inspiring stories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="bg-indigo-50 rounded-xl lg:rounded-2xl p-6 lg:p-8 border border-indigo-100">
        <div className="flex items-center space-x-3 mb-4">
          <Sparkles className="h-6 w-6 text-indigo-600" />
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
            Story Moderation Center
          </h2>
        </div>
        <p className="text-gray-700 text-sm lg:text-base">
          Review and approve inspiring stories from our community. Each story helps build trust and encourages more people to contribute to meaningful causes. 📖✨
        </p>
      </div>

      {stories.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl lg:rounded-2xl shadow-sm border border-indigo-100">
          <div className="h-24 w-24 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileImage className="h-12 w-12 text-indigo-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            All Stories Reviewed! 🎉
          </h3>
          <p className="text-gray-600 mb-6 px-4 max-w-md mx-auto">
            Great job! All user stories have been reviewed and approved. New submissions will appear here for moderation.
          </p>
          <button
            onClick={fetchStories}
            className="text-indigo-600 hover:text-indigo-700 font-semibold px-6 py-3 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <Bell className="h-4 w-4" />
            <span>Check for New Stories</span>
          </button>
        </div>
      ) : (
        stories.map((story, index) => (
          <div
            key={story._id}
            className="bg-white rounded-xl lg:rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="bg-indigo-50 p-4 lg:p-6 border-b border-indigo-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-indigo-500 rounded-xl text-white shadow-md">
                    {story.fileType?.startsWith("video/") ? (
                      <VideoIcon className="h-5 w-5" />
                    ) : (
                      <ImageIcon className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900">
                      {story.title}
                    </h3>
                    <p className="text-sm text-gray-600 flex items-center space-x-1">
                      <span>Story #{index + 1}</span>
                      <span>•</span>
                      <span>Pending Review</span>
                    </p>
                  </div>
                </div>
                <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg text-xs font-medium">
                  ⏳ Awaiting Review
                </div>
              </div>
            </div>

            <div className="p-4 lg:p-6">
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span>Story Content</span>
                </h4>
                <p className="text-gray-700 leading-relaxed text-sm lg:text-base bg-gray-50 p-4 rounded-xl border-l-4 border-blue-200">
                  {story.description}
                </p>
              </div>

              {/* File Preview */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <ImageIcon className="h-4 w-4 text-green-500" />
                  <span>Media Preview</span>
                </h4>
                <div className="bg-blue-50 rounded-xl p-4 border-2 border-dashed border-gray-200">
                  {story.fileType?.startsWith("video/") ? (
                    <video
                      src={`${VITE_BACKEND_URL}/stories/file/${story._id}`}
                      controls
                      className="w-full max-h-64 rounded-xl shadow-md"
                    />
                  ) : story.fileType?.startsWith("image/") ? (
                    <img
                      src={`${VITE_BACKEND_URL}/stories/file/${story._id}`}
                      alt={story.title}
                      className="max-h-64 rounded-xl cursor-pointer hover:opacity-90 transition-opacity mx-auto shadow-md"
                      onClick={() =>
                        setSelectedImage(
                          `${VITE_BACKEND_URL}/stories/file/${story._id}`
                        )
                      }
                    />
                  ) : story.fileKey ? (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <a
                        href={`${VITE_BACKEND_URL}/stories/file/${story._id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 font-medium underline"
                      >
                        📄 View Attached File
                      </a>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">No media attached</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                  💡 Moderation Guidelines
                </h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Ensure content is appropriate and respectful</li>
                  <li>• Verify story authenticity and relevance</li>
                  <li>• Check for any inappropriate language or content</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end space-y-3 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => handleUpdate(story._id, "rejected")}
                  disabled={processing}
                  className="bg-red-50 text-red-700 px-6 py-3 rounded-xl hover:bg-red-100 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 font-semibold border border-red-200 hover:border-red-300"
                >
                  <XCircle className="h-4 w-4" />
                  <span>{processing ? "Processing..." : "Reject Story"}</span>
                </button>
                <button
                  onClick={() => handleUpdate(story._id, "approved")}
                  disabled={processing}
                  className="bg-green-50 text-green-700 px-6 py-3 rounded-xl hover:bg-green-100 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 font-semibold border border-green-200 hover:border-green-300"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>{processing ? "Processing..." : "Approve & Publish"}</span>
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// ------------------ Main Admin Dashboard ------------------
const AdminDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("pending");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [applications, setApplications] = useState([]);
  const [donations, setDonations] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  const adminData = JSON.parse(localStorage.getItem("adminData"));

  useEffect(() => {
    fetchApplications();
    fetchDonations();
    fetchStoriesCount();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${VITE_BACKEND_URL}/application/all`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      setApplications(response.data);
    } catch (error) {
      console.error("Error fetching applications:", error);
      if (error.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchDonations = async () => {
    try {
      const response = await axios.get(`${VITE_BACKEND_URL}/api/donations/all`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      setDonations(response.data);
    } catch (error) {
      console.error("Error fetching donations:", error);
      if (error.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    }
  };

  const fetchStoriesCount = async () => {
    try {
      const response = await axios.get(`${VITE_BACKEND_URL}/stories/pending`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      setStories(response.data || []);
    } catch (error) {
      console.error("Error fetching stories:", error);
      if (error.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    }
  };

  const handleApprove = async (id) => {
    try {
      setProcessing(true);
      await axios.put(
        `${VITE_BACKEND_URL}/application/update/${id}`,
        { status: "approved" },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      setSuccessMessage("Application approved successfully! 🎉");
      fetchApplications();
    } catch (error) {
      console.error("Error approving application:", error);
      if (error.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    } finally {
      setProcessing(false);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleReject = async (id) => {
    try {
      setProcessing(true);
      await axios.put(
        `${VITE_BACKEND_URL}/application/update/${id}`,
        { status: "rejected" },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      setSuccessMessage("Application has been rejected.");
      fetchApplications();
    } catch (error) {
      console.error("Error rejecting application:", error);
      if (error.status === 401) {
        setErrorMessage("Authorization Failed Please Login First");
        setTimeout(() => {
          navigate('/admin/login');
        }, 5000);
      }
    } finally {
      setProcessing(false);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const filteredApplications = applications.filter(
    (app) => app.status === selectedTab
  );

  const getTabIcon = (tab) => {
    switch (tab) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      case "tracking":
        return <Activity className="h-4 w-4" />;
      case "stories":
        return <FileImage className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getTabCount = (tab) => {
    switch (tab) {
      case "pending":
        return applications.filter(app => app.status === "pending").length;
      case "approved":
        return applications.filter(app => app.status === "approved").length;
      case "rejected":
        return applications.filter(app => app.status === "rejected").length;
      case "tracking":
        return donations.length;
      case "stories":
        return stories.filter(str => str.status === "pending").length;
      default:
        return 0;
    }
  };

  const totalDonationAmount = donations.reduce((sum, donation) => sum + (donation.amount || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 lg:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Logo Section */}
            <div className="flex items-center">
              <div className="p-3 bg-blue-500 rounded-xl lg:rounded-2xl mr-4 shadow-lg">
                <Heart className="h-6 w-6 lg:h-8 lg:w-8 text-white" />
              </div>
              <div>
                <span className="text-xl lg:text-2xl font-bold text-blue-600">
                  Give With Haji
                </span>
                <p className="text-sm text-gray-600 font-medium">Admin Management Portal</p>
              </div>
            </div>

            {/* Admin Info */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              <div className="h-12 w-12 lg:h-14 lg:w-14 bg-blue-500 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                <Crown className="h-6 w-6 lg:h-7 lg:w-7 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg lg:text-xl font-bold text-gray-900">
                  Welcome back, {adminData?.name || 'Admin'} 👋
                </h1>
                <p className="text-sm text-gray-600 truncate flex items-center space-x-1">
                  <Shield className="h-3 w-3" />
                  <span>{adminData?.email || 'admin@example.com'}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-200 mb-4">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Admin Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Transform Lives Through Sacred Journeys 🕋
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Manage applications, track donations, and moderate community stories to help believers complete their spiritual pilgrimage to the Holy Land. Your management makes dreams come true! ✨
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
          <StatsCard
            title="⏳ Pending Reviews"
            value={applications.filter(app => app.status === "pending").length}
            icon={Clock}
            bgColor="bg-yellow-50"
            textColor="text-yellow-600"
            description="Awaiting your approval"
            trend="+12% this week"
          />
          <StatsCard
            title="✅ Approved Journeys"
            value={applications.filter(app => app.status === "approved").length}
            icon={CheckCircle}
            bgColor="bg-green-50"
            textColor="text-green-600"
            description="Dreams made possible"
            trend="+8% this month"
          />
          <StatsCard
            title="💰 Total Donations"
            value={`$${totalDonationAmount.toLocaleString()}`}
            icon={CreditCard}
            bgColor="bg-blue-50"
            textColor="text-blue-600"
            description="Community generosity"
            trend="+23% this month"
          />
          <StatsCard
            title="📊 Active Tracking"
            value={donations.filter(d => d.status === "completed").length}
            icon={Activity}
            bgColor="bg-indigo-50"
            textColor="text-indigo-600"
            description="Journey progress updates"
            trend="Real-time"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg border border-gray-200 mb-6 lg:mb-8 overflow-hidden">
          <div className="flex overflow-x-auto p-2">
            {["pending", "approved", "rejected", "tracking", "stories"].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`flex-shrink-0 flex items-center justify-center space-x-2 px-4 lg:px-6 py-3 lg:py-4 rounded-xl text-sm lg:text-base font-semibold transition-all duration-300 min-w-max lg:flex-1 transform hover:scale-105 ${
                  selectedTab === tab
                    ? "bg-blue-500 text-white shadow-lg"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                {getTabIcon(tab)}
                <span className="capitalize">{tab}</span>
             {getTabCount(tab) > 0 && (
  <span className={`px-2 py-1 text-xs rounded-full font-bold ${
    selectedTab === tab
      ? "bg-white text-blue-600"
      : "bg-red-100 text-red-600"
  }`}>
    {getTabCount(tab)}
  </span>
)}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-green-200 rounded-full">
                <CheckCircle className="h-4 w-4 text-green-700" />
              </div>
              <span className="font-semibold">{successMessage}</span>
            </div>
          </div>
        )}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-red-200 rounded-full">
                <XCircle className="h-4 w-4 text-red-700" />
              </div>
              <span className="font-semibold">{errorMessage}</span>
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin h-8 w-8 border-3 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-500 text-base font-medium">Loading dashboard data...</p>
            </div>
          </div>
        ) : selectedTab === "tracking" ? (
          <DonationStatusManager setSuccessMessage={setSuccessMessage} setErrorMessage={setErrorMessage} donations={donations} />
        ) : selectedTab === "stories" ? (
          <StoryModeration setSuccessMessage={setSuccessMessage} setErrorMessage={setErrorMessage} setSelectedImage={setSelectedImage} />
        ) : (
          <div className="space-y-6 lg:space-y-8">
            {filteredApplications.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl lg:rounded-2xl shadow-lg border border-blue-100">
                <div className="h-24 w-24 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="h-12 w-12 text-blue-500" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
                  {selectedTab === "pending" ? "All Caught Up! 🎉" : `No ${selectedTab} applications`}
                </h3>
                <p className="text-gray-600 text-sm lg:text-base px-4 mb-6 max-w-md mx-auto">
                  {selectedTab === "pending" 
                    ? "Great job! All applications have been reviewed. New submissions will appear here for your review."
                    : `No applications have been ${selectedTab} yet. Check back as more applications are processed.`
                  }
                </p>
                <div className="text-4xl mb-4">
                  {selectedTab === "pending" ? "✅" : selectedTab === "approved" ? "🎊" : "📋"}
                </div>
              </div>
            ) : (
              <>
                <div className="bg-blue-50 rounded-xl p-4 lg:p-6 border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-blue-600" />
                    <h2 className="text-lg font-bold text-gray-900">
                      {selectedTab.charAt(0).toUpperCase() + selectedTab.slice(1)} Applications 
                      <span className="text-blue-600">({filteredApplications.length})</span>
                    </h2>
                  </div>
                  <p className="text-sm text-gray-700 mt-2">
                    {selectedTab === "pending" && "Review these applications carefully to help deserving individuals reach their spiritual destination."}
                    {selectedTab === "approved" && "These approved applications are now available for community funding."}
                    {selectedTab === "rejected" && "Applications that didn't meet the criteria for approval."}
                  </p>
                </div>
                <div className="grid gap-6 lg:gap-8">
                  {filteredApplications.map((application) => (
                    <AdminApplicationCard
                      key={application._id}
                      application={application}
                      onApprove={handleApprove}
                      onReject={handleReject}
                      isProcessing={processing}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="p-4 bg-blue-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">Image Preview</h3>
                  <button
                    className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                    onClick={() => setSelectedImage(null)}
                  >
                    <XCircle className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <img
                  src={selectedImage}
                  alt="Preview"
                  className="max-h-full max-w-full rounded-xl shadow-lg mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;