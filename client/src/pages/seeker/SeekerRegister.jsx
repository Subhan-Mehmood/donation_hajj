import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Heart } from 'lucide-react';
import axios from 'axios';
import Header from "../../components/Header";
import { useLanguage } from "../../contexts/LanguageContext";

const SeekerRegister = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (formData.password !== formData.confirmPassword) {
      setError(t('seekerRegister.errorPasswordMismatch'));
      return;
    }
    
    if (formData.password.length < 6) {
      setError(t('seekerRegister.errorPasswordLength'));
      return;
    }

    setLoading(true);
    
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      const response = await axios.post(`${backendUrl}/seeker/register`, {
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password
      });

      if (response.data.token) {
        localStorage.setItem('seekerToken', response.data.token);
        localStorage.setItem('seekerData', JSON.stringify(response.data.seeker));
        
        setSuccessMessage(t('seekerRegister.successMessage'));
        setTimeout(() => {
          navigate('/seeker/login');
        }, 1500);
      }
    } catch (error) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.errors) {
        setError(error.response.data.errors[0].msg);
      } else {
        setError(t('seekerRegister.errorRegistration'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
        <Header/>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-16">
          <div className="w-full max-w-md">
            {/* Title */}
            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">{t('seekerRegister.title')}</h1>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {t('seekerRegister.subtitle')}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t('seekerRegister.description')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerRegister.fullNameLabel')}:
                </label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder={t('seekerRegister.fullNamePlaceholder')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerRegister.emailLabel')}:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('seekerRegister.emailPlaceholder')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerRegister.passwordLabel')}:
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={t('seekerRegister.passwordPlaceholder')}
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

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerRegister.confirmPasswordLabel')}:
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder={t('seekerRegister.confirmPasswordPlaceholder')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent pr-12 text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showConfirmPassword ? (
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
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 text-sm shadow-md hover:shadow-lg"
              >
                {loading ? t('seekerRegister.submitButtonLoading') : t('seekerRegister.submitButton')}
              </button>

              {/* Login Link */}
              <div className="text-center pt-4">
                <span className="text-gray-600 text-sm">{t('seekerRegister.loginPrompt')} </span>
                <Link to="/seeker/login" className="text-amber-600 hover:text-amber-700 font-medium text-sm">
                  {t('seekerRegister.loginLink')}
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

export default SeekerRegister;