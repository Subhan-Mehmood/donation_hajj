import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, User, Menu, X, Users, Shield, BookOpen, Phone } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.menu-button')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent hover:from-blue-700 hover:to-indigo-800 transition-all duration-300">
                Give With Haji
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <Link
                to="/community"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 px-4 py-2 rounded-xl hover:bg-blue-50"
              >
                <BookOpen className="h-4 w-4" />
                <span>Stories</span>
              </Link>
              <Link
                to="/learn-more"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 px-4 py-2 rounded-xl hover:bg-blue-50"
              >
                <Users className="h-4 w-4" />
                <span>About</span>
              </Link>
              <Link
                to="/contact"
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 px-4 py-2 rounded-xl hover:bg-blue-50"
              >
                <Phone className="h-4 w-4" />
                <span>Contact</span>
              </Link>

              {/* Divider */}
              <div className="h-8 w-px bg-gray-200 mx-4"></div>

              {/* Auth Buttons */}
              <div className="flex items-center space-x-3">
                <Link
                  to="/donor/login"
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-2.5 rounded-full hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Donor
                </Link>
                <Link
                  to="/seeker/login"
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-6 py-2.5 rounded-full hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 font-medium flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <User className="h-4 w-4" />
                  <span>Seeker</span>
                </Link>
                <Link
                  to="/admin/login"
                  className="border-2 border-gray-300 text-gray-700 px-6 py-2.5 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-medium flex items-center space-x-2"
                >
                  <Shield className="h-4 w-4" />
                  <span>Admin</span>
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden menu-button p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden">
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-white shadow-2xl mobile-menu">
            <div className="flex flex-col h-full">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center mr-3">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-800">Give With Haji</span>
                </div>
                <button
                  onClick={closeMenu}
                  className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5 text-gray-700" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 px-6 py-8 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Navigation
                  </h3>
                  <Link
                    to="/community"
                    onClick={closeMenu}
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 p-3 rounded-xl hover:bg-blue-50"
                  >
                    <BookOpen className="h-5 w-5" />
                    <span>Stories</span>
                  </Link>
                  <Link
                    to="/learn-more"
                    onClick={closeMenu}
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 p-3 rounded-xl hover:bg-blue-50"
                  >
                    <Users className="h-5 w-5" />
                    <span>About</span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 p-3 rounded-xl hover:bg-blue-50"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Contact</span>
                  </Link>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200"></div>

                {/* Auth Links */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Account Access
                  </h3>
                  <Link
                    to="/donor/login"
                    onClick={closeMenu}
                    className="flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 font-medium shadow-md w-full"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    <span>Donor Login</span>
                  </Link>
                  <Link
                    to="/seeker/login"
                    onClick={closeMenu}
                    className="flex items-center justify-center bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-6 py-4 rounded-xl hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 font-medium shadow-md w-full"
                  >
                    <User className="h-5 w-5 mr-2" />
                    <span>Seeker Login</span>
                  </Link>
                  <Link
                    to="/admin/login"
                    onClick={closeMenu}
                    className="flex items-center justify-center border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-medium w-full"
                  >
                    <Shield className="h-5 w-5 mr-2" />
                    <span>Admin Login</span>
                  </Link>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div className="p-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 text-center">
                  Connecting hearts through giving
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;