import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const isRTL = language === 'ar' || language === 'ur';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMenuOpen &&
        !event.target.closest(".mobile-menu") &&
        !event.target.closest(".menu-button")
      ) {
        setIsMenuOpen(false);
      }
      if (
        isLanguageOpen &&
        !event.target.closest(".language-dropdown")
      ) {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen, isLanguageOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setIsLanguageOpen(false);
  };

  const languages = {
    en: 'English',
    ar: 'العربية',
    ur: 'اردو'
  };

  return (
    <>
    <header className="bg-white/30 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-200/50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16 sm:h-20">
      {/* Logo */}
      <div className="flex items-center space-x-2 ">
        <img
          src="/images/download.png"
          alt="Logo"
          className="h-8 w-8 object-contain mr-2"
        />
        <Link
          to="/"
          className="text-lg sm:text-xl font-bold text-gray-800 hover:text-amber-600 transition-colors"
        >
          {t('header.logo')}
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-6">
        <Link to="/" className="nav-link">{t('header.home')}</Link>
        <Link to="/community" className="nav-link">{t('header.stories')}</Link>
        <Link to="/learn-more" className="nav-link">{t('header.about')}</Link>
        <Link to="/contact" className="nav-link">{t('header.contact')}</Link>

        <Link to="/donor/login" className="btn-yellow">{t('header.donate')}</Link>
        <Link to="/seeker/login" className="btn-amber">{t('header.seeking')}</Link>
        <Link to="/admin/login" className="btn-dark">{t('header.admin')}</Link>

        <div className="relative language-dropdown">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="p-2 rounded-lg hover:bg-gray-100/80 transition-colors"
            aria-label="Change language"
          >
            <Globe className="h-5 w-5 text-gray-700" />
          </button>
          {isLanguageOpen && (
            <div className={`absolute ${isRTL ? 'left-0 origin-top-left' : 'right-0 origin-top-right'} mt-2 w-44 bg-white rounded-lg shadow-lg py-2 z-50`}> 
              {Object.entries(languages).map(([code, name]) => (
                <button
                  key={code}
                  onClick={() => handleLanguageChange(code)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
                    language === code ? 'bg-amber-50 text-amber-600 font-semibold' : 'text-gray-700'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Menu Button and Language Selector */}
      <div className="lg:hidden flex items-center space-x-2">
        <div className="relative language-dropdown">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="p-2 rounded-lg hover:bg-gray-100/80 transition-colors"
            aria-label="Change language"
          >
            <Globe className="h-5 w-5 text-gray-700" />
          </button>
          {isLanguageOpen && (
            <div className={`absolute ${isRTL ? 'left-0 origin-top-left' : 'right-0 origin-top-right'} mt-2 w-44 bg-white rounded-lg shadow-lg py-2 z-50`}>
              {Object.entries(languages).map(([code, name]) => (
                <button
                  key={code}
                  onClick={() => handleLanguageChange(code)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
                    language === code ? 'bg-amber-50 text-amber-600 font-semibold' : 'text-gray-700'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={toggleMenu}
          className="p-2 rounded-lg hover:bg-gray-100/80 menu-button"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6 text-gray-700" />
          ) : (
            <Menu className="h-6 w-6 text-gray-700" />
          )}
        </button>
      </div>
    </div>
  </div>
</header>


      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden">
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-white shadow-2xl mobile-menu">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center">
                  <div className="p-2 w-8 bg-amber-50 rounded-xl mr-3">
                    <img src="/images/download.png" />
                  </div>
                  <span className="text-lg font-bold text-gray-800">
                    {t('header.logo')}
                  </span>
                </div>
                <button
                  onClick={closeMenu}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5 text-gray-700" />
                </button>
              </div>

              <div className="flex-1 px-5 py-6 space-y-4">
                <div className="space-y-2">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    className="block text-gray-700 hover:text-amber-600 font-medium transition-all duration-200 p-2 rounded-xl hover:bg-amber-50"
                  >
                    {t('header.home')}
                  </Link>
                  <Link
                    to="/community"
                    onClick={closeMenu}
                    className="block text-gray-700 hover:text-amber-600 font-medium transition-all duration-200 p-2 rounded-xl hover:bg-amber-50"
                  >
                    {t('header.stories')}
                  </Link>
                  <Link
                    to="/learn-more"
                    onClick={closeMenu}
                    className="block text-gray-700 hover:text-amber-600 font-medium transition-all duration-200 p-2 rounded-xl hover:bg-amber-50"
                  >
                    {t('header.about')}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="block text-gray-700 hover:text-amber-600 font-medium transition-all duration-200 p-2 rounded-xl hover:bg-amber-50"
                  >
                    {t('header.contact')}
                  </Link>
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <Link
                    to="/donor/login"
                    onClick={closeMenu}
                    className="block bg-yellow-600 text-white px-4 py-3 rounded-full hover:bg-yellow-500 transition-all duration-200 font-medium text-center"
                  >
                    {t('header.donate')}
                  </Link>
                  <Link
                    to="/seeker/login"
                    onClick={closeMenu}
                    className="block bg-yellow-500 text-white px-4 py-3 rounded-full hover:bg-yellow-600 transition-all duration-200 font-medium text-center"
                  >
                    {t('header.seeking')}
                  </Link>
                  <Link
                    to="/admin/login"
                    onClick={closeMenu}
                    className="block bg-yellow-700 text-white px-4 py-3 rounded-full hover:bg-yellow-800 transition-all duration-200 font-medium text-center"
                  >
                    {t('header.admin')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;