import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Heart } from "lucide-react";
import axios from "axios";
import Header from "../../components/Header";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL ;
      const response = await axios.post(`${backendUrl}/admin/login`, {
        email: formData.email,
        password: formData.password
      });

      console.log("Login success:", response.data.admin);


        localStorage.setItem("adminToken", response.data.token);

      localStorage.setItem("adminData", JSON.stringify(response.data.admin));
    setSuccessMessage("✅ Admin logged in  successfully redirecting to Dashboard!");
    setLoading(false)
    setTimeout(() => {
      navigate("/admin/dashboard"); // 👈 redirect after login
    }, 3000);
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      seterrorMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header/>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-16">
          <div className="w-full max-w-md">
            {/* Title */}
            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                Welcome Back Admin!
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed">
               Login to access pending Application form and manage seekers support requests and fullfill their sacred journey manage campaigns and funds also share verified media content on our community page.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password:
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="****************"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent pr-12 text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {successMessage && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                  {successMessage}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-400 hover:bg-gray-500 text-white py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 text-sm"
              >
                {loading ? "Signing In..." : "Login"}
              </button>

              {/* register Link */}
              <div className="text-center pt-4">
                <span className="text-gray-600 text-sm">
                  New to Give With Haji?{" "}
                </span>
                <Link
                  to="/admin/register"
                  className="text-amber-600 hover:text-amber-700 font-medium text-sm"
                >
                  Register
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - Centered Kaaba Image */}
        <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 lg:bg-white">
          <div className="flex items-center justify-center w-full h-full max-w-full">
            <img
              src="/images/kaaba.png"
              alt="Kaaba"
              className="w-full h-auto  object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
