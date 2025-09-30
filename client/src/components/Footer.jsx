// Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer style={{ backgroundColor: "#A9967E" }} className="text-gray-800">
      <div className="max-w-7xl mx-auto px-4 font-bold sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="p-2 rounded-xl mr-3 shadow-sm">
                <img src="/images/download.png" alt="Logo" className="h-8 w-8 bg-none object-contain" />
              </div>
              <span className="text-xl font-bold text-gray-800">{t('footer.companyName')}</span>
            </div>
            <div className="space-y-3 text-sm">
              <p><span className="font-semibold">{t('footer.address')}</span> {t('footer.addressValue')}</p>
              <p><span className="font-semibold">{t('footer.phone')}</span> {t('footer.phoneValue')}</p>
              <p><span className="font-semibold">{t('footer.email')}</span> {t('footer.emailValue')}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800">{t('footer.quickLinks')}</h3>
            <div className="space-y-3 text-sm">
              <Link to="/" className="block hover:text-amber-700 transition-colors">{t('footer.home')}</Link>
              <Link to="/community" className="block hover:text-amber-700 transition-colors">{t('footer.stories')}</Link>
              <Link to="/learn-more" className="block hover:text-amber-700 transition-colors">{t('footer.howItWorks')}</Link>
              <Link to="/donor/login" className="block hover:text-amber-700 transition-colors">{t('footer.donate')}</Link>
              <Link to="/seeker/login" className="block hover:text-amber-700 transition-colors">{t('footer.applyForSupport')}</Link>
              <Link to="/contact" className="block hover:text-amber-700 transition-colors">{t('footer.contact')}</Link>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800">{t('footer.socialMedia')}</h3>
            <div className="space-y-3 text-sm">
              <a href="#" className="block hover:text-amber-700 transition-colors">{t('footer.facebook')}</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">{t('footer.instagram')}</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">{t('footer.twitter')}</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">{t('footer.linkedin')}</a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-400 mt-8 pt-8 text-center text-sm">
          <p className="text-gray-700">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;