import React from "react";
import { XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentCancel = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-4">
      <XCircle className="h-20 w-20 text-red-600 mb-6" />
      <h1 className="text-3xl font-bold text-red-700 mb-2">Payment Canceled</h1>
      <p className="text-gray-700 mb-6">
        Your payment was not completed. You can try again whenever you’re ready.
      </p>
      <Link
        to="/donor/dashboard"
        className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default PaymentCancel;
