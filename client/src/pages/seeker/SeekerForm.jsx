import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Upload, Users, DollarSign, FileText, UserCheck, CheckCircle, AlertCircle } from 'lucide-react';
import axios from "axios";
import Header from "../../components/Header";
import { useLanguage } from "../../contexts/LanguageContext";

const SeekerForm = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    idUpload: null,
    familySize: "",
    incomeBracket: "",
    requestedAmount: "",
    hajjReason: "",
    referenceName: "",
    referencePhone: "",
    referenceRelation: "",
    travelType: "Hajj"
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const formDataObj = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null) formDataObj.append(key, formData[key]);
      });

      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      console.log('submitting to:', `${backendUrl}/application/submit`);

      const response = await axios.post(`${backendUrl}/application/submit`, formDataObj, {
        headers: {
          'Content-Type': 'multipart/form-data',
          "Authorization" : `Bearer ${localStorage.getItem("seekerToken")}`
        }
      });
      console.log("Response:", response.data);

      setSuccessMessage(t('seekerForm.successMessage'));
      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setSuccessMessage("");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          address: "",
          idUpload: null,
          familySize: "",
          incomeBracket: "",
          hajjReason: "",
          referenceName: "",
          referencePhone: "",
          referenceRelation: "",
          requestedAmount:'',
          travelType: "Hajj"
        });
      }, 15000);

    } catch (error) {
      setErrorMessage(t('seekerForm.errorMessage'));
        console.error("Submission error:", error.response || error.message || error);

    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t('seekerForm.applicationSubmitted')}
              </h2>
              <p className="text-gray-600 mb-6">
                {t('seekerForm.thankYouMessage')}
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-800 mb-2">{t('seekerForm.whatHappensNext')}</h3>
                <ul className="text-sm text-blue-700 space-y-1 text-left">
                  <li>{t('seekerForm.adminReviews')}</li>
                  <li>{t('seekerForm.documentVerification')}</li>
                  <li>{t('seekerForm.adminContact')}</li>
                  <li>{t('seekerForm.caseGoesLive')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
 

  return (
    <div>
      <Header/>
    
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl  mx-auto">
        {/* Header */}
    
        {/* Success/Error Messages */}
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

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Personal Information Section */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <User className="h-5 w-5 text-blue-600" />
                  <span>{t('seekerForm.personalInfo')}</span>
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.fullNameLabel')} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('seekerForm.fullNamePlaceholder')}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.emailLabel')} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('seekerForm.emailPlaceholder')}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.phoneLabel')} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('seekerForm.phonePlaceholder')}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.travelTypeLabel')} *
                  </label>
                  <select
                    name="travelType"
                    value={formData.travelType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Hajj">Hajj</option>
                    <option value="Umrah">Umrah</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerForm.addressLabel')} *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('seekerForm.addressPlaceholder')}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Family & Financial Information */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span>{t('seekerForm.familyFinancialInfo')}</span>
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.familySizeLabel')} *
                  </label>
                  <select
                    name="familySize"
                    value={formData.familySize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">{t('seekerForm.familySizePlaceholder')}</option>
                    <option value="1">{t('seekerForm.onePerson')}</option>
                    <option value="2">{t('seekerForm.twoPeople')}</option>
                    <option value="3">{t('seekerForm.threePeople')}</option>
                    <option value="4">{t('seekerForm.fourPeople')}</option>
                    <option value="5">{t('seekerForm.fivePeople')}</option>
                    <option value="6+">{t('seekerForm.sixPlusPeople')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.monthlyIncomeLabel')} *
                  </label>
                  <select
                    name="incomeBracket"
                    value={formData.incomeBracket}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">{t('seekerForm.monthlyIncomePlaceholder')}</option>
                    <option value="under-500">{t('seekerForm.under500')}</option>
                    <option value="500-1000">{t('seekerForm.fiveToThousand')}</option>
                    <option value="1000-2000">{t('seekerForm.thousandToTwoThousand')}</option>
                    <option value="2000-3000">{t('seekerForm.twoToThreeThousand')}</option>
                    <option value="over-3000">{t('seekerForm.overThreeThousand')}</option>
                  </select>
                </div>
              </div>
            </div>

            

  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {t('seekerForm.requestedAmountLabel')} *
    </label>
    <div className="relative">
      <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
      <input
        type="number"
        name="requestedAmount"
        value={formData.requestedAmount}
        onChange={handleChange}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        placeholder={t('seekerForm.requestedAmountPlaceholder')}
        required
      />
    </div>
  </div>

            {/* Documentation */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span>{t('seekerForm.documentation')}</span>
                </h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerForm.idUploadLabel')} *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    {t('seekerForm.idUploadDesc')}
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    {t('seekerForm.idUploadFormats')}
                  </p>

                  {/* File Input */}
                  <input
                    type="file"
                    name="idUpload"
                    onChange={handleChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    id="idUpload"
                  />
                  <label
                    htmlFor="idUpload"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer inline-block"
                  >
{t('seekerForm.chooseFile')}
                  </label>
                  {formData.idUpload && (
                    <div className="mt-4 text-sm text-gray-600">
                      <span className="font-medium">{t('seekerForm.selected')}</span>
                      {formData.idUpload.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Reason & Reference */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <UserCheck className="h-5 w-5 text-blue-600" />
                  <span>{t('seekerForm.reasonReference')}</span>
                </h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('seekerForm.reasonLabel')} *
                </label>
                <textarea
                  name="hajjReason"
                  value={formData.hajjReason}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={t('seekerForm.reasonPlaceholder')}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  {t('seekerForm.reasonHelp')}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">{t('seekerForm.referenceContact')}</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('seekerForm.referenceNameLabel')} *
                    </label>
                    <input
                      type="text"
                      name="referenceName"
                      value={formData.referenceName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('seekerForm.referenceNamePlaceholder')}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('seekerForm.referencePhoneLabel')} *
                    </label>
                    <input
                      type="tel"
                      name="referencePhone"
                      value={formData.referencePhone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('seekerForm.referencePhonePlaceholder')}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('seekerForm.relationshipPosition')} *
                  </label>
                  <input
                    type="text"
                    name="referenceRelation"
                    value={formData.referenceRelation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('seekerForm.relationshipPlaceholder')}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Terms and Submit */}
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800">{t('seekerForm.importantNotice')}</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      {t('seekerForm.importantNoticeText')}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{t('seekerForm.submitButtonLoading')}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    <span>{t('seekerForm.submitButton')}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};

export default SeekerForm;
