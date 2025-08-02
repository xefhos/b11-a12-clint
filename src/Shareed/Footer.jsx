import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Fixing the missing import
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa'; // ✅ Adding the missing icons

const Footer = () => {
  return (
    <div className="bg-[var(--bg-color)] text-[var(--text-color)] px-8 py-12 border-t border-[var(--border-color)]">
      <footer className="max-w-6xl mx-auto flex justify-between flex-wrap gap-8 text-sm">
        {/* Contact */}
        <div>
          <h2 className="text-[var(--highlight-color)] font-semibold text-lg mb-4">Contact Info</h2>
          <p>Email: support@foodify.com</p>
          <p>Phone: +880 123 456 789</p>
          <p>Dhaka, Bangladesh</p>
        </div>

        {/* Legal Links */}
        <div>
          <h2 className="text-[var(--highlight-color)] font-semibold text-lg mb-4">Terms</h2>
          <Link to="/privacy" className="block mb-2 hover:text-[var(--highlight-color)] transition">
            Privacy Policy
          </Link>
          <Link to="/terms" className="block mb-2 hover:text-[var(--highlight-color)] transition">
            Terms of Service
          </Link>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-[var(--highlight-color)] font-semibold text-lg mb-4">Social</h2>
          <div className="flex gap-6 text-2xl text-[var(--text-color)]">
            <a href="#" className="hover:text-[var(--highlight-color)] transition"><FaFacebook /></a>
            <a href="#" className="hover:text-[var(--highlight-color)] transition"><FaTwitter /></a>
            <a href="#" className="hover:text-[var(--highlight-color)] transition"><FaInstagram /></a>
            <a href="#" className="hover:text-[var(--highlight-color)] transition"><FaGithub /></a>
          </div>
        </div>
      </footer>

      <div className="text-center mt-10 text-xs text-[var(--text-color)] opacity-60">
        &copy; {new Date().getFullYear()} Foodify. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
