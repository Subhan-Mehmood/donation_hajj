import React, { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(false); // We won't verify for now
  const [verified, setVerified] = useState(true); // Always show success

  useEffect(() => {
    /*
    // Commented out for now, will use later when webhook is ready
    const verifyPayment = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/donations/verify-session?session_id=${sessionId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
            },
          }
        );
        if (response.data.success) {
          setVerified(true);
        } else {
          setVerified(false);
        }
      } catch (err) {
        console.error("Verification error:", err);
        setVerified(false);
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) {
      verifyPayment();
    }
    */
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <p className="text-gray-600 text-lg">Processing your payment...</p>
      </div>
    );
  }

  if (!verified) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-4">
        <h1 className="text-2xl font-bold text-red-600 mb-2">Verification Failed</h1>
        <p className="text-gray-700 mb-6">
          We could not verify your payment. Please contact support.
        </p>
        <Link
          to="/donor/dashboard"
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  // ✅ Payment Success UI
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-4">
      <CheckCircle className="h-24 w-24 text-green-600 mb-6 animate-bounce" />
      <h1 className="text-3xl font-bold text-green-700 mb-2">Payment Successful!</h1>
      <p className="text-gray-700 text-center mb-6 max-w-md">
        Thank you for your generous donation. Your support makes a huge difference for the cause.
      </p>
      <Link
        to="/donor/dashboard"
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition shadow-lg"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default PaymentSuccess;
