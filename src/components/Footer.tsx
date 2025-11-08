import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-10 mt-16">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-10 text-center md:text-left">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold mb-3">QuickBite 🍴</h2>
          <p className="text-sm text-orange-100 leading-relaxed">
            Your one-stop canteen ordering solution.  
            Fresh. Fast. Fuss-free.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/menu" className="hover:underline">Menu</Link></li>
            <li><Link to="/orders" className="hover:underline">My Orders</Link></li>
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm mb-2 flex justify-center md:justify-start items-center gap-2">
            <Mail className="h-4 w-4" /> support@quickbite.com
          </p>
          <p className="text-sm mb-4 flex justify-center md:justify-start items-center gap-2">
            <Phone className="h-4 w-4" /> +91 98765 43210
          </p>

          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-orange-200">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-orange-200">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-orange-200">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t border-white/30 mt-10 pt-4 text-center text-sm text-orange-100">
        © {new Date().getFullYear()} QuickBite Campus Hub — All Rights Reserved
      </div>
    </footer>
  );
};
