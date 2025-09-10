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
} from "lucide-react";
import axios from "axios";

const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// ------------------ Application Card ------------------
const AdminApplicationCard = ({
  application,
  onApprove,
  onReject,
  isProcessing,
}) => {
  const [showDetails, setShowDetails] = useState(false);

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
      alert("Failed to load document. Please try again.");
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

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {application.fullName}
                </h3>
                <p className="text-gray-600">
                  {application.email} • {application.phone}
                </p>
                <p className="text-sm text-gray-500">{application.address}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-4">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                  application.status
                )}`}
              >
                {application.status.charAt(0).toUpperCase() +
                  application.status.slice(1)}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {application.travelType}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  Family: {application.familySize}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {formatDate(application.submittedAt)}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">
                Financial Background:
              </h4>
              <p className="text-sm text-gray-600">
                Income Bracket: {application.incomeBracket}
              </p>
              <p className="text-sm text-gray-600">
                Requested Amount: {application.requestedAmount}
              </p>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">
                Reason for Application:
              </h4>
              <p className="text-gray-700">{application.hajjReason}</p>
            </div>

            {showDetails && (
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Additional Information:
                </h4>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h5 className="font-medium text-gray-800 text-sm">
                      Reference Details:
                    </h5>
                    <p className="text-sm text-gray-600">
                      Name: {application.referenceName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Phone: {application.referencePhone}
                    </p>
                    <p className="text-sm text-gray-600">
                      Relation: {application.referenceRelation}
                    </p>
                  </div>
                </div>
                <div>
                  <h5 className="font-medium text-gray-800 text-sm mb-2">
                    ID Document:
                  </h5>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-600">
                      ID/Passport Document
                    </span>
                    {application.idFile && (
                      <button
                        onClick={() => handleViewDocument(application._id)}
                        className="text-blue-600 cursor-pointer hover:text-blue-700 text-sm underline"
                        type="button"
                      >
                        View Document
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
          >
            <Eye className="h-4 w-4" />
            <span>{showDetails ? "Hide Details" : "View Details"}</span>
          </button>

          {application.status === "pending" && (
            <div className="flex space-x-3">
              <button
                onClick={() => onReject(application._id)}
                disabled={isProcessing}
                className="bg-red-50 text-red-700 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50"
              >
                <XCircle className="h-4 w-4" />
                <span>{isProcessing ? "Processing..." : "Reject"}</span>
              </button>
              <button
                onClick={() => onApprove(application._id)}
                disabled={isProcessing}
                className="bg-green-50 text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{isProcessing ? "Processing..." : "Approve"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};



// ------------------ Donation Status Manager ------------------
const DonationStatusManager = ({ donations, onUpdateStatus }) => {
  const [selectedDonation, setSelectedDonation] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [updateMessage, setUpdateMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const adminData = JSON.parse(localStorage.getItem('adminData'))

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (selectedDonation && newStatus && updateMessage) {
      try {
        // find the selected donation details (applicant + donor)
        const donation = donations.find((d) => d._id === selectedDonation);

        await axios.post(
          `${VITE_BACKEND_URL}/tracking/updatestatus`,
          {
            donationId: donation._id,
            donorId: donation.donorId, // must exist in your donation object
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
        alert("Failed to update donation tracking.");
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Update Donation Progress
      </h3>

      {successMessage && (
        <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleStatusUpdate} className="space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Donation
            </label>
            <select
              value={selectedDonation}
              onChange={(e) => setSelectedDonation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Status
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select status...</option>
              <option value="pending">Pending</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Update Message
            </label>
            <input
              type="text"
              value={updateMessage}
              onChange={(e) => setUpdateMessage(e.target.value)}
              placeholder="e.g., Visa approved successfully"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <Zap className="h-4 w-4" />
          <span>Send Update</span>
        </button>
      </form>

      <div className="mt-6">
        <h4 className="font-medium text-gray-900 mb-3">
          Current Donations Status
        </h4>
        <div className="grid md:grid-cols-3 gap-4">
          {donations.map((donation) => (
            <div key={donation._id} className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-900">
                {donation.applicantName}
              </h5>
              <p className="text-sm text-gray-600">
                Donor: {donation.donorName}
              </p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mt-2 bg-blue-50 text-blue-700">
                {donation.status || "pending"}
              </span>
            </div>
          ))}
        </div>
      </div>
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
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchApplications();
    fetchDonations();
  }, []);

  // ------------------ Fetch Applications ------------------
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${VITE_BACKEND_URL}/application/all`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      setApplications(response.data);
      setErrorMessage("");
    } catch (error) {
      console.error("Error fetching applications:", error);
      setErrorMessage("Failed to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Fetch Donations History ------------------
  const fetchDonations = async () => {
    try {
            const donorData = JSON.parse(localStorage.getItem('donorData'))
      const response = await axios.get(
        `${VITE_BACKEND_URL}/api/donations/gethistory/${donorData._id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
          },
        }
      );
      const donationsData = Array.isArray(response.data.history)
        ? response.data.history
        : [];
      setDonations(donationsData);
  

      // Notify new donation
      if (donationsData.length > donations.length) {
        const latest = donationsData[donationsData.length - 1];
        setSuccessMessage(
          `New donation received for ${latest.applicantName} from ${latest.donorName}`
        );
        setTimeout(() => setSuccessMessage(""), 5000);
      }
    } catch (error) {
      console.log(error.message);
      setDonations([]);
    }
  };

  // ------------------ Approve/Reject ------------------
  const handleApprove = async (applicationId) => {
    try {
      setProcessing(true);
      await axios.put(
        `${VITE_BACKEND_URL}/application/update/${applicationId}`,
        { status: "approved" },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      setSuccessMessage("Application approved successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      await fetchApplications();
    } catch (error) {
      setErrorMessage("Failed to approve application.");
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async (applicationId) => {
    try {
      setProcessing(true);
      await axios.put(
        `${VITE_BACKEND_URL}/application/update/${applicationId}`,
        { status: "rejected" },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      setErrorMessage("Application rejected.");
      setTimeout(() => setErrorMessage(""), 3000);
      await fetchApplications();
    } catch (error) {
      setErrorMessage("Failed to reject application.");
    } finally {
      setProcessing(false);
    }
  };



  const filteredApplications = applications.filter((app) => {
    if (selectedTab === "pending") return app.status === "pending";
    if (selectedTab === "approved") return app.status === "approved";
    if (selectedTab === "rejected") return app.status === "rejected";
    return true;
  });

  const pendingCount = applications.filter(
    (app) => app.status === "pending"
  ).length;
  const approvedCount = applications.filter(
    (app) => app.status === "approved"
  ).length;
  const rejectedCount = applications.filter(
    (app) => app.status === "rejected"
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
              Review and manage pilgrimage applications
            </p>
          </div>
          <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
            <span className="font-medium">{pendingCount} Pending Reviews</span>
          </div>
        </div>

        {successMessage && (
          <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
            {errorMessage}
          </div>
        )}

        {/* Tabs */}
        <div className="flex space-x-1 bg-white rounded-lg p-1 mb-8 w-fit border border-gray-200">
          <button
            onClick={() => setSelectedTab("pending")}
            className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
              selectedTab === "pending"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            Pending Applications ({pendingCount})
          </button>
          <button
            onClick={() => setSelectedTab("approved")}
            className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
              selectedTab === "approved"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            Approved ({approvedCount})
          </button>
          <button
            onClick={() => setSelectedTab("rejected")}
            className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
              selectedTab === "rejected"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            Rejected ({rejectedCount})
          </button>
          <button
            onClick={() => setSelectedTab("tracking")}
            className={`px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
              selectedTab === "tracking"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            Donation Tracking
          </button>
        </div>

        {/* Content */}
        {selectedTab === "tracking" ? (
          <DonationStatusManager
            donations={donations}
            
          />
        ) : (
          <div className="space-y-6">
            {filteredApplications.length === 0 ? (
              <div className="text-center py-12">
                <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No {selectedTab} applications
                </h3>
                <p className="text-gray-600">
                  {selectedTab === "pending"
                    ? "No applications are currently pending review."
                    : `No applications have been ${selectedTab}.`}
                </p>
                <button
                  onClick={fetchApplications}
                  className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Refresh
                </button>
              </div>
            ) : (
              filteredApplications.map((application) => (
                <AdminApplicationCard
                  key={application._id}
                  application={application}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  isProcessing={processing}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
