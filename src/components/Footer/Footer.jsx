import React from 'react';
import Logo from '../../assets/Logo.svg';
import { IoLogoFacebook } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const links = [
    "Company", "About", "Careers", "Mobile", "Blog", "How we work?",
    "Information", "Help/FAQ", "Press", "Affiliates", "Hotel owners",
    "Partners", "More", "Home", "About Us", "Recipe", "Gallery"
  ];

  return (
    <footer className="bg-[#121212] text-white py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between gap-10 mb-8">
          <div className="flex flex-col gap-4 md:max-w-xs">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={Logo} alt="Logo" className="w-8 h-8" />
              <h1 className="text-3xl font-bold">Ketchen</h1>
            </div>
            <p className="text-white/80">
              Open an account in minutes, get full financial control for much longer.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-white/80">
            {links.map((link, index) => (
              <p key={index} className="cursor-pointer hover:text-[#d8644f] transition-colors duration-300">
                {link}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 mb-6">
          <div className="flex gap-4 text-2xl">
            <IoLogoFacebook className="hover:text-[#d8644f] transition-colors duration-300 hover:scale-110" />
            <FaInstagram className="hover:text-[#d8644f] transition-colors duration-300 hover:scale-110" />
            <FaXTwitter className="hover:text-[#d8644f] transition-colors duration-300 hover:scale-110" />
          </div>
          <hr className="w-full border-t border-white/20" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between text-white/60 text-sm gap-2 sm:gap-0">
          <p>@2025 - Chef's kitchen. Distributed By ThemeWagon and Developed by GetNextjsTemplates</p>
          <p className="sm:text-right">Privacy policy | Terms & conditions</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;