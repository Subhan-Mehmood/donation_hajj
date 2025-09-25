// Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer = () => {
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
              <span className="text-xl font-bold text-gray-800">Give With Haji</span>
            </div>
            <div className="space-y-3 text-sm">
              <p><span className="font-semibold">Address:</span> 123 Dar Support Center, Riyadh, Saudi Arabia, 12345</p>
              <p><span className="font-semibold">Phone:</span> +92 300 1234567</p>
              <p><span className="font-semibold">Email:</span> support@givewithhaji.org</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800">Quick Links</h3>
            <div className="space-y-3 text-sm">
              <Link to="/" className="block hover:text-amber-700 transition-colors">Home</Link>
              <Link to="/stories" className="block hover:text-amber-700 transition-colors">Stories</Link>
              <Link to="/how-it-works" className="block hover:text-amber-700 transition-colors">How It Works</Link>
              <Link to="/donate" className="block hover:text-amber-700 transition-colors">Donate</Link>
              <Link to="/apply" className="block hover:text-amber-700 transition-colors">Apply for Support</Link>
              <Link to="/stories" className="block hover:text-amber-700 transition-colors">Stories</Link>
              <Link to="/contact" className="block hover:text-amber-700 transition-colors">Contact</Link>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800">Social Media</h3>
            <div className="space-y-3 text-sm">
              <a href="#" className="block hover:text-amber-700 transition-colors">Facebook</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">Instagram</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">Twitter (X)</a>
              <a href="#" className="block hover:text-amber-700 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-400 mt-8 pt-8 text-center text-sm">
          <p className="text-gray-700">© 2025 Give With Haji - All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;