import React from "react";
import { FaLinkedinIn, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 m-10 rounded-3xl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center">

          <div className="mb-8 text-center">
            <div className="flex justify-center mb-4">
              <Logo />
            </div>
            <p className="text-gray-400 text-sm max-w-2xl">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle. From personal packages to business shipments — we
              deliver on time, every time.
            </p>
          </div>

          <nav className="mb-8">
            <ul className="flex flex-wrap justify-center gap-8 text-sm">
              <li>
                <a
                  href="#services"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#coverage"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  Coverage
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#CAEB66] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex gap-4 mb-6">
            <a
              href="#linkedin"
              className="w-10 h-10 bg-[#0077B5] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-white text-lg" />
            </a>
            <a
              href="#twitter"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="Twitter"
            >
              <FaXTwitter className="text-white text-lg" />
            </a>
            <a
              href="#facebook"
              className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-white text-lg" />
            </a>
            <a
              href="#youtube"
              className="w-10 h-10 bg-[#FF0000] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              aria-label="YouTube"
            >
              <FaYoutube className="text-white text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
