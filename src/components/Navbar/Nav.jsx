import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Logo from '../../assets/Logo.svg';
import { Menu, X } from 'lucide-react';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollWithOffset = (el) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const yOffset = -80; // Adjust this value based on navbar height
    window.scrollTo({ top: yCoordinate + yOffset, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#374151]' : 'bg-[#374151]/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <HashLink scroll={scrollWithOffset} to="/#home">
  <div className="flex items-center gap-2 cursor-pointer">
    <img src={Logo} alt="Logo" className="w-8 h-8" />
    <h1 className="text-3xl font-bold text-white">Ketchen</h1>
  </div>
</HashLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex flex-1 justify-center gap-8 font-medium">
          <li className="hover:text-[#DF6853] text-gray-400 cursor-pointer transition-colors">
            <HashLink scroll={scrollWithOffset} to="/#home">Home</HashLink>
          </li>
          <li className="hover:text-[#DF6853] text-gray-400 cursor-pointer transition-colors">
            <HashLink scroll={scrollWithOffset} to="/#about">About</HashLink>
          </li>
          <li className="hover:text-[#DF6853] text-gray-400 cursor-pointer transition-colors">
            <HashLink scroll={scrollWithOffset} to="/#recipe">Recipe</HashLink>
          </li>
          <li className="hover:text-[#DF6853] text-gray-400 cursor-pointer transition-colors">
            <HashLink scroll={scrollWithOffset} to="/#gallery">Gallery</HashLink>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-3">
          <Link to="/signin">
            <button className="px-4 py-2 font-semibold rounded-full cursor-pointer bg-[#8d7773] text-white hover:bg-[#DF6853] transition">
              Sign in
            </button>
          </Link>
          <Link to="/signup">
            <button className="px-4 py-2 rounded-full cursor-pointer font-semibold bg-[#DF6853] text-white hover:bg-[#8d7773] transition">
              Sign up
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="mt-4 space-y-4 text-center bg-[#374151]/90 backdrop-blur-sm rounded-lg p-4">
            <ul className="flex flex-col gap-4 font-semibold">
              <li className="hover:text-[#DF6853] text-gray-200 cursor-pointer">
                <HashLink scroll={scrollWithOffset} to="/#home" onClick={() => setIsOpen(false)}>Home</HashLink>
              </li>
              <li className="hover:text-[#DF6853] text-gray-200 cursor-pointer">
                <HashLink scroll={scrollWithOffset} to="/#about" onClick={() => setIsOpen(false)}>About</HashLink>
              </li>
              <li className="hover:text-[#DF6853] text-gray-200 cursor-pointer">
                <HashLink scroll={scrollWithOffset} to="/#recipe" onClick={() => setIsOpen(false)}>Recipe</HashLink>
              </li>
              <li className="hover:text-[#DF6853] text-gray-200 cursor-pointer">
                <HashLink scroll={scrollWithOffset} to="/#gallery" onClick={() => setIsOpen(false)}>Gallery</HashLink>
              </li>
            </ul>
            <div className="flex flex-col gap-3">
              <Link to="/signin" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 rounded-md bg-[#8d7773] text-white">Sign in</button>
              </Link>
              <Link to="/signup" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 rounded-md bg-[#DF6853] text-white">Sign up</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;